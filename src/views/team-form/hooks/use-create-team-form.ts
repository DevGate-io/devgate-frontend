'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import { TEAM_QUERY_KEYS } from '@/shared/api/teams/query-keys';
import { teamsRepository } from '@/shared/api/teams/repository';
import type { CreateTeamDtoType } from '@/shared/api/teams/types';
import { pageConfig } from '@/shared/config/page.config';
import { TEAM_FORM_LABELS } from '@/views/team-form/constants';
import { buildCreateTeamDto } from '@/views/team-form/lib/build-create-team-dto';
import {
	TEAM_FORM_DEFAULT_STATE,
	TEAM_FORM_VALIDATORS,
} from '@/views/team-form/models/team-form.constants';
import type { TeamFormStateType } from '@/views/team-form/types';

export const useCreateTeamForm = () => {
	const router = useRouter();
	const queryClient = useQueryClient();

	const form = useForm<TeamFormStateType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		validate: {
			name: TEAM_FORM_VALIDATORS.name.check,
			slug: TEAM_FORM_VALIDATORS.slug.check,
			departmentId: TEAM_FORM_VALIDATORS.departmentId,
		},
		initialValues: TEAM_FORM_DEFAULT_STATE,
	});

	const mutation = useMutation(
		(state: TeamFormStateType) =>
			teamsRepository.create(
				buildCreateTeamDto(state) satisfies CreateTeamDtoType,
			),
		{
			onSuccess: async (created) => {
				notifications.show({
					color: 'green',
					title: TEAM_FORM_LABELS.successTitle,
					message: TEAM_FORM_LABELS.successMessage,
				});
				await queryClient.invalidateQueries([TEAM_QUERY_KEYS.LIST]);
				router.push(pageConfig.teams.team(created.id));
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: TEAM_FORM_LABELS.errorTitle,
					message:
						error instanceof Error
							? error.message
							: TEAM_FORM_LABELS.errorMessage,
				});
			},
		},
	);

	return {
		form,
		handlers: {
			handleSubmit: (state: TeamFormStateType) => mutation.mutate(state),
			handleCancel: () => router.push(pageConfig.teams.list),
		},
		state: {
			isLoading: mutation.isLoading,
		},
	};
};
