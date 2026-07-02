'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import type { TeamType } from '@/entities/team';
import { TEAM_QUERY_KEYS } from '@/shared/api/teams/query-keys';
import { updateTeam } from '@/shared/api/teams/update-team';
import { pageConfig } from '@/shared/config/page.config';
import { buildUpdateTeamDto } from '@/views/team-form/lib/build-update-team-dto';
import { teamToFormState } from '@/views/team-form/lib/team-to-form-state';
import { TEAM_FORM_VALIDATORS } from '@/views/team-form/models/team-form.constants';
import { TEAM_FORM_LABELS } from '@/views/team-form/constants';
import type { TeamFormStateType } from '@/views/team-form/types';

export const useUpdateTeamForm = (team: TeamType) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	const form = useForm<TeamFormStateType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		validate: {
			name: TEAM_FORM_VALIDATORS.name.check,
			slug: TEAM_FORM_VALIDATORS.slug.check,
		},
		initialValues: teamToFormState(team),
	});

	const mutation = useMutation(
		(state: TeamFormStateType) =>
			updateTeam(team.id, buildUpdateTeamDto(state)),
		{
			onSuccess: async (updated) => {
				notifications.show({
					color: 'green',
					title: TEAM_FORM_LABELS.editSuccessTitle,
					message: TEAM_FORM_LABELS.editSuccessMessage,
				});
				await queryClient.invalidateQueries([TEAM_QUERY_KEYS.LIST]);
				await queryClient.invalidateQueries([
					TEAM_QUERY_KEYS.DETAIL,
					updated.id,
				]);
				router.push(`${pageConfig.teams}/${updated.id}`);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'red',
					title: TEAM_FORM_LABELS.editErrorTitle,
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
			handleCancel: () => router.push(`${pageConfig.teams}/${team.id}`),
		},
		state: {
			isLoading: mutation.isLoading,
		},
	};
};
