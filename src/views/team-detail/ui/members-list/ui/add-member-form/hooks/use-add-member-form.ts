'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { TeamRole } from '@/entities/team';
import { TEAM_QUERY_KEYS } from '@/shared/api/teams/query-keys';
import { teamsRepository } from '@/shared/api/teams/repository';
import { USER_QUERY_KEYS } from '@/shared/api/users/query-keys';
import { usersRepository } from '@/shared/api/users/repository';
import {
	TEAM_DETAIL_LABELS,
	TEAM_ROLE_OPTIONS,
} from '@/views/team-detail/constants';

type AddMemberFormState = {
	userId: string;
	role: TeamRole;
};

export const useAddMemberForm = (
	teamId: string,
	opened: boolean,
	onClose: () => void,
) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	const { data: users = [] } = useQuery(
		USER_QUERY_KEYS.LIST,
		() => usersRepository.list(),
		{ enabled: opened },
	);

	const form = useForm<AddMemberFormState>({
		mode: 'uncontrolled',
		initialValues: {
			userId: '',
			role: TeamRole.MEMBER,
		},
	});

	const mutation = useMutation(
		(state: AddMemberFormState) =>
			teamsRepository.addMember(teamId, {
				userId: state.userId,
				role: state.role,
			}),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: TEAM_DETAIL_LABELS.memberAddedTitle,
					message: TEAM_DETAIL_LABELS.memberAddedMessage,
				});

				await Promise.all([
					queryClient.invalidateQueries([TEAM_QUERY_KEYS.DETAIL, teamId]),
					queryClient.invalidateQueries([TEAM_QUERY_KEYS.LIST]),
				]);

				form.reset();
				onClose();
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: TEAM_DETAIL_LABELS.memberAddErrorTitle,
					message:
						error instanceof Error
							? error.message
							: TEAM_DETAIL_LABELS.memberAddError,
				});
			},
		},
	);

	const handleClose = () => {
		form.reset();
		onClose();
	};

	const userOptions = users.map((user) => ({
		value: user.id,
		label: `${user.fullName} (${user.email})`,
	}));

	return {
		form,
		state: {
			isLoading: mutation.isLoading,
			userOptions,
			roleOptions: TEAM_ROLE_OPTIONS,
		},
		handlers: {
			handleSubmit: form.onSubmit((values) => mutation.mutate(values)),
			handleClose,
		},
	};
};
