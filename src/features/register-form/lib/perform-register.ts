import type { RegisterFormState } from '@/features/register-form/types';
import { authRepository } from '@/shared/api/auth/repository';
import type {
	AuthenticatedResponse,
	RegisterDto,
} from '@/shared/api/auth/types';

// The backend always grants ADMIN to the first (and only allowed) self-registered user.
export const performRegister = async (
	data: RegisterFormState,
): Promise<AuthenticatedResponse> => {
	const registerDto: RegisterDto = {
		fullName: data.fullName,
		email: data.email,
		password: data.password,
	};

	return authRepository.register(registerDto);
};
