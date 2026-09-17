import type { Role, User } from '@/entities/user';

export type AuthDto = {
	email: string;
	password: string;
};

export type RegisterDto = AuthDto & {
	fullName: string;
	role: Role;
};

export type AccessTokenResponse = {
	accessToken: string;
	refreshToken: string;
};

export type AuthenticatedResponse = AccessTokenResponse & {
	user: User;
};
