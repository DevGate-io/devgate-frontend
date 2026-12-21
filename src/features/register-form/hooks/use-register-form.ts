import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation } from 'react-query';
import { performRegister } from '@/features/register-form/lib/perform-register';
import {
	REGISTER_FORM_DEFAULT_STATE,
	REGISTER_FORM_VALIDATORS,
} from '@/features/register-form/models/register-form.constants';
import type { RegisterFormState } from '@/features/register-form/types';
import { authRepository } from '@/shared/api/auth/repository';
import type { AuthenticatedResponse } from '@/shared/api/auth/types';
import { pageConfig } from '@/shared/config/page.config';

export const useRegisterForm = () => {
	const router = useRouter();
	const { fullName, email, password } = REGISTER_FORM_VALIDATORS;

	const form = useForm<RegisterFormState>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		validate: {
			fullName: fullName.check,
			email: email.check,
			password: password.check,
		},
		initialValues: REGISTER_FORM_DEFAULT_STATE,
	});

	const mutation = useMutation<
		AuthenticatedResponse,
		unknown,
		RegisterFormState
	>((data) => performRegister(data), {
		onSuccess: async ({ accessToken, refreshToken }) => {
			await authRepository.setAuthCookies(accessToken, refreshToken);
			router.replace(pageConfig.onboarding.organization);
			router.refresh();
		},
		onError: (error) => {
			notifications.show({
				color: 'danger',
				title: 'Не удалось создать администратора',
				message:
					error instanceof Error
						? error.message
						: 'Проверьте данные и попробуйте ещё раз',
			});
		},
	});

	return {
		form,
		handlers: {
			handleSubmit: (data: RegisterFormState) => mutation.mutate(data),
		},
		state: {
			isLoading: mutation.isLoading,
		},
	};
};
