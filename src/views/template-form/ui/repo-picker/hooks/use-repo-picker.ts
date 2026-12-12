'use client';

import { useIntegrationRepos } from '@/views/admin-integrations/hooks/use-integration-repos';

type UseRepoPickerParams = {
	integrationId: string;
	selectedOwner: string;
	selectedRepo: string;
	onSelect: (owner: string, repo: string) => void;
};

export const useRepoPicker = ({
	integrationId,
	selectedOwner,
	selectedRepo,
	onSelect,
}: UseRepoPickerParams) => {
	const query = useIntegrationRepos(
		integrationId || undefined,
		integrationId.length > 0,
	);

	const items = query.data?.map((repo) => {
		const [owner] = repo.fullName.split('/');

		return {
			fullName: repo.fullName,
			name: repo.name,
			isTemplate: repo.isTemplate,
			owner,
			isSelected: selectedOwner === owner && selectedRepo === repo.name,
		};
	});

	return {
		items,
		isLoading: query.isLoading,
		isError: query.isError,
		refetch: () => void query.refetch(),
		hasIntegration: integrationId.length > 0,
		handlers: {
			select: onSelect,
		},
	};
};
