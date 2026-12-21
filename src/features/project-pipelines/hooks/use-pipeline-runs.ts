'use client';

import { useQueries, useQuery } from 'react-query';
import {
	IntegrationKind,
	IntegrationStatus,
	type IntegrationType,
} from '@/entities/integration';
import type { ServiceType } from '@/entities/service';
import { parseRepoUrl } from '@/features/project-pipelines/lib/parse-repo-url';
import type { PipelineRunsEntryType } from '@/features/project-pipelines/types';
import { INTEGRATION_QUERY_KEYS } from '@/shared/api/integrations/query-keys';
import { integrationsRepository } from '@/shared/api/integrations/repository';
import { PIPELINE_QUERY_KEYS } from '@/shared/api/pipelines/query-keys';
import { pipelinesRepository } from '@/shared/api/pipelines/repository';
import { normalizeHost } from '@/shared/lib/scm-provider';

const RUNS_REFETCH_INTERVAL_MS = 15_000;

export type ProjectRepoType = {
	host: string;
	path: string;
};

export const isConnectedScm = (integration: IntegrationType): boolean =>
	integration.kind === IntegrationKind.SCM &&
	integration.status === IntegrationStatus.CONNECTED;

export const getProjectRepos = (services: ServiceType[]): ProjectRepoType[] => {
	const repos = new Map<string, ProjectRepoType>();

	for (const service of services) {
		const parsed = parseRepoUrl(service.repoUrl);

		if (parsed) {
			repos.set(`${parsed.host}/${parsed.path}`, parsed);
		}
	}

	return [...repos.values()];
};

export type UsePipelineRunsResultType = {
	entries: PipelineRunsEntryType[];
	isLoading: boolean;
	isError: boolean;
	hasRepos: boolean;
	hasMatchingIntegration: boolean;
};

export const usePipelineRuns = (
	services: ServiceType[],
): UsePipelineRunsResultType => {
	const repos = getProjectRepos(services);

	const integrationsQuery = useQuery(
		INTEGRATION_QUERY_KEYS.LIST,
		integrationsRepository.list,
		{ enabled: repos.length > 0 },
	);

	const scmIntegrations = (integrationsQuery.data ?? []).filter(isConnectedScm);
	const integrationByHost = new Map(
		scmIntegrations.map((integration) => [
			normalizeHost(integration.provider),
			integration,
		]),
	);

	const runsQueries = useQueries(
		repos.map((repo) => {
			const integration = integrationByHost.get(repo.host) ?? null;

			return {
				queryKey: [
					PIPELINE_QUERY_KEYS.RUNS,
					integration?.id ?? null,
					repo.host,
					repo.path,
				],
				queryFn: () =>
					pipelinesRepository.getRuns({
						integrationId: integration?.id ?? '',
						project: repo.path,
					}),
				enabled: integration !== null,
				refetchInterval: RUNS_REFETCH_INTERVAL_MS,
			};
		}),
	);

	const entries = repos
		.flatMap((repo, index) => {
			const integration = integrationByHost.get(repo.host);

			if (!integration) {
				return [];
			}

			return (runsQueries[index]?.data ?? []).map((run) => ({
				host: repo.host,
				path: repo.path,
				integrationId: integration.id,
				run,
			}));
		})
		.sort((a, b) => b.run.updatedAt.localeCompare(a.run.updatedAt));

	return {
		entries,
		isLoading:
			integrationsQuery.isLoading ||
			runsQueries.some((query) => query.isLoading),
		isError:
			integrationsQuery.isError || runsQueries.some((query) => query.isError),
		hasRepos: repos.length > 0,
		hasMatchingIntegration: repos.some((repo) =>
			integrationByHost.has(repo.host),
		),
	};
};
