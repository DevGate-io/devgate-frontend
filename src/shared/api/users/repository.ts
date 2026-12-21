import { isAxiosError } from 'axios';
import type { TeamMemberUserType } from '@/entities/user';
import { apiClient } from '@/shared/api/client';
import type {
	CreateUserDtoType,
	UpdateUserDtoType,
	UpdateUserRoleDtoType,
	UsersFiltersType,
} from '@/shared/api/users/types';
import { API_URLS } from '@/shared/config/api-urls';

export const usersRepository = {
	async list(filters: UsersFiltersType = {}): Promise<TeamMemberUserType[]> {
		try {
			const response = await apiClient.get<TeamMemberUserType[]>(
				API_URLS.users,
				{
					params: filters,
				},
			);

			return response.data;
		} catch (error) {
			console.error(error);

			return [];
		}
	},

	async getById(id: string): Promise<TeamMemberUserType | null> {
		try {
			const response = await apiClient.get<TeamMemberUserType>(
				`${API_URLS.users}/${id}`,
			);

			return response.data;
		} catch (error) {
			if (isAxiosError(error) && error.response?.status === 404) {
				return null;
			}

			// TODO: backend may not expose GET /users/:id yet — fall back to the list.
			console.error(error);
			const users = await usersRepository.list();

			return users.find((user) => user.id === id) ?? null;
		}
	},

	async create(dto: CreateUserDtoType): Promise<TeamMemberUserType> {
		const response = await fetch('/api/users', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(dto),
		});

		if (!response.ok) {
			const error = await response.json().catch(() => null);
			throw new Error(error?.detail ?? 'Не удалось создать пользователя');
		}

		return response.json();
	},

	async update(dto: UpdateUserDtoType): Promise<TeamMemberUserType> {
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
	},

	async delete(id: string): Promise<void> {
		const response = await fetch(`/api/users/${id}`, { method: 'DELETE' });

		if (!response.ok) {
			const error = await response.json().catch(() => null);
			throw new Error(error?.detail ?? 'Не удалось удалить пользователя');
		}
	},

	async updateRole(
		id: string,
		dto: UpdateUserRoleDtoType,
	): Promise<TeamMemberUserType> {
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
	},
};
