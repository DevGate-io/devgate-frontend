import { Role } from '@/entities/user';
import type { RegisterFormState } from '@/features/register-form/types';
import { register } from '@/shared/api/auth/register';
import type {
	AuthenticatedResponse,
	RegisterDto,
} from '@/shared/api/auth/types';

export const performRegister = async (
	data: RegisterFormState,
): Promise<AuthenticatedResponse> => {
	const registerDto: RegisterDto = {
		fullName: data.fullName,
		email: data.email,
		password: data.password,
		role: Role.ADMIN,
	};

	return register(registerDto);
};
