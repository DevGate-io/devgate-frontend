'use client';

import { useDisclosure } from '@mantine/hooks';
import type { TeamMemberType } from '@/entities/team';
import { ROLE_ORDER } from '@/views/team-detail/constants';

export const useMembersList = (members: TeamMemberType[]) => {
	const [addOpened, { open, close }] = useDisclosure(false);
	const sortedMembers = [...members].sort(
		(a, b) => ROLE_ORDER[a.role] - ROLE_ORDER[b.role],
	);

	return {
		state: {
			addOpened,
			members: sortedMembers,
		},
		handlers: {
			openAdd: open,
			closeAdd: close,
		},
	};
};
