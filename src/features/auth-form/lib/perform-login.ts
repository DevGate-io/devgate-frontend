import type { AuthFormState } from '@/features/auth-form/types';
import { authRepository } from '@/shared/api/auth/repository';
import type { AuthenticatedResponse } from '@/shared/api/auth/types';

export const performLogin = async (
	data: AuthFormState,
): Promise<AuthenticatedResponse> => {
	return authRepository.login({ email: data.login, password: data.password });
};
