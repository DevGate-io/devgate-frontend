import type { Role } from '@/entities/user';

export type CreateUserDtoType = {
	fullName: string;
	email: string;
	password: string;
	role?: Role;
};

export type UsersFiltersType = {
	search?: string;
};

export type UpdateUserDtoType = {
	fullName: string;
	email: string;
	password: string;
	role?: Role;
};

export type UpdateUserRoleDtoType = {
	role: Role;
};
