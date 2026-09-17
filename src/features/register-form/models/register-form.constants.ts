import { isEmail } from '@mantine/form';
import type { RegisterFormState } from '@/features/register-form/types';

export const PASSWORD_MIN_LENGTH = 8;

export const REGISTER_FORM_DEFAULT_STATE: RegisterFormState = {
	fullName: '',
	email: '',
	password: '',
};

export const REGISTER_FORM_VALIDATORS = {
	fullName: {
		check: (value: string) =>
			value.trim().length > 0 ? null : 'Укажите полное имя',
	},
	email: {
		check: isEmail('Неверная электронная почта'),
	},
	password: {
		check: (value: string) =>
			value.length >= PASSWORD_MIN_LENGTH
				? null
				: `Пароль должен содержать минимум ${PASSWORD_MIN_LENGTH} символов`,
	},
};

export const REGISTER_FORM_LABELS = {
	fullName: 'Полное имя',
	fullNamePlaceholder: 'Иван Петров',
	email: 'Электронная почта',
	password: 'Пароль',
	submit: 'Создать администратора',
} as const;
