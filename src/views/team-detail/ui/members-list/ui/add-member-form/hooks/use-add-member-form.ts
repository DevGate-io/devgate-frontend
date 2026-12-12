'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { TeamRole } from '@/entities/team';
import { addTeamMember } from '@/shared/api/teams/add-team-member';
import { TEAM_QUERY_KEYS } from '@/shared/api/teams/query-keys';
import { getUsers } from '@/shared/api/users/get-users';
import { USER_QUERY_KEYS } from '@/shared/api/users/query-keys';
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
		() => getUsers(),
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
