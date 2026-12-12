import { Role } from '@/entities/user';

export const isRole = (value: string): value is Role =>
	(Object.values(Role) as string[]).includes(value);
