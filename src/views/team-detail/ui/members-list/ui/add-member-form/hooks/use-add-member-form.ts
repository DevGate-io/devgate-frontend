'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { TeamRole } from '@/entities/team';
import { addTeamMember } from '@/shared/api/teams/add-team-member';
import { TEAM_QUERY_KEYS } from '@/shared/api/teams/query-keys';
import { getUsers } from '@/shared/api/users/get-users';
import { USER_QUERY_KEYS } from '@/shared/api/users/query-keys';
import { TEAM_DETAIL_LABELS } from '@/views/team-detail/constants';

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
		() => getUsers(),
		{ enabled: opened },
	);

	console.log(users);

	const form = useForm<AddMemberFormState>({
		mode: 'uncontrolled',
		initialValues: {
			userId: '',
			role: TeamRole.MEMBER,
		},
	});

	const mutation = useMutation(
		(state: AddMemberFormState) =>
			addTeamMember(teamId, { userId: state.userId, role: state.role }),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: TEAM_DETAIL_LABELS.memberAddedTitle,
					message: TEAM_DETAIL_LABELS.memberAddedMessage,
				});

				await queryClient.invalidateQueries([TEAM_QUERY_KEYS.DETAIL, teamId]);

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

	const handleClose = useCallback(() => {
		form.reset();
		onClose();
	}, [form, onClose]);

	return {
		form,
		users,
		handlers: {
			handleSubmit: (values: AddMemberFormState) => mutation.mutate(values),
			handleClose,
		},
		state: {
			isLoading: mutation.isLoading,
		},
	};
};
