import type { TeamMemberType, TeamType } from '@/entities/team';
import { apiClient } from '@/shared/api/client';
import type {
	AddTeamMemberDtoType,
	CreateTeamDtoType,
	TeamsFiltersType,
	UpdateTeamDtoType,
	UpdateTeamMemberRoleDtoType,
} from '@/shared/api/teams/types';
import { API_URLS } from '@/shared/config/api-urls';

export const teamsRepository = {
	async list(
		filters: TeamsFiltersType = {},
		options: { throwOnError?: boolean } = {},
	): Promise<TeamType[]> {
		try {
			const response = await apiClient.get<TeamType[]>(API_URLS.teams, {
				params: filters,
			});

			return response.data;
		} catch (error) {
			if (options.throwOnError) {
				throw error;
			}
			console.error(error);
			return [];
		}
	},

	async getById(id: string): Promise<TeamType | null> {
		try {
			const response = await apiClient.get<TeamType>(`${API_URLS.teams}/${id}`);
			return response.data;
		} catch {
			return null;
		}
	},

	async create(dto: CreateTeamDtoType): Promise<TeamType> {
		const response = await apiClient.post<TeamType>(API_URLS.teams, dto);
		return response.data;
	},

	async update(id: string, dto: UpdateTeamDtoType): Promise<TeamType> {
		const response = await apiClient.patch<TeamType>(
			`${API_URLS.teams}/${id}`,
			dto,
		);
		return response.data;
	},

	async delete(id: string): Promise<void> {
		await apiClient.delete(`${API_URLS.teams}/${id}`);
	},

	async addMember(
		teamId: string,
		dto: AddTeamMemberDtoType,
	): Promise<TeamMemberType> {
		const response = await apiClient.post<TeamMemberType>(
			`${API_URLS.teams}/${teamId}/members`,
			dto,
		);
		return response.data;
	},

	async removeMember(teamId: string, memberId: string): Promise<void> {
		await apiClient.delete(`${API_URLS.teams}/${teamId}/members/${memberId}`);
	},

	async updateMemberRole(
		teamId: string,
		memberId: string,
		dto: UpdateTeamMemberRoleDtoType,
	): Promise<TeamMemberType> {
		const response = await apiClient.patch<TeamMemberType>(
			`${API_URLS.teams}/${teamId}/members/${memberId}/role`,
			dto,
		);
		return response.data;
	},
};
