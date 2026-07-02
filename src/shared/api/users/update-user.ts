import type { Role } from '@/entities/user';
import type { TeamMemberUserType } from '@/entities/user';

export type UpdateUserDtoType = {
	fullName: string;
	email: string;
	password: string;
	role?: Role;
};

export const updateUser = async (
	dto: UpdateUserDtoType,
): Promise<TeamMemberUserType> => {
	const response = await fetch('/api/users', {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(dto),
	});

	if (!response.ok) {
		const error = await response.json().catch(() => null);
		throw new Error(error?.detail ?? 'Не удалось обновить пользователя');
	}

	return response.json();
};
