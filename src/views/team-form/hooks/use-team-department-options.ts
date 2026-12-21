'use client';

import { useQuery } from 'react-query';
import { getDepartmentOptions } from '@/entities/organization/lib/get-department-options';
import { ORGANIZATION_QUERY_KEYS } from '@/shared/api/organizations/query-keys';
import { organizationsRepository } from '@/shared/api/organizations/repository';
import { TEAM_FORM_LABELS } from '@/views/team-form/constants';

export const useTeamDepartmentOptions = () => {
	const { data, isLoading, isError } = useQuery(
		[ORGANIZATION_QUERY_KEYS.LIST],
		organizationsRepository.list,
	);
	const options = getDepartmentOptions(data ?? []);

	let description: string | undefined;
	if (isLoading) {
		description = TEAM_FORM_LABELS.department.loading;
	} else if (options.length === 0) {
		description = isError
			? TEAM_FORM_LABELS.department.unavailable
			: TEAM_FORM_LABELS.department.empty;
	}

	return { options, description };
};
