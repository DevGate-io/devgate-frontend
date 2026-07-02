import type { Role } from '@/entities/user';
import type { TeamMemberUserType } from '@/entities/user';

export type UpdateUserRoleDtoType = {
	role: Role;
};

export const updateUserRole = async (
	id: string,
	dto: UpdateUserRoleDtoType,
): Promise<TeamMemberUserType> => {
	const response = await fetch(`/api/users/${id}/role`, {
		method: 'PATCH',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(dto),
	});

	if (!response.ok) {
		const error = await response.json().catch(() => null);
		throw new Error(error?.detail ?? 'Не удалось обновить роль');
	}

	return response.json();
};
