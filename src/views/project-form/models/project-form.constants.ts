import type { ProjectFormStateType } from '@/views/project-form/types';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const PROJECT_FORM_DEFAULT_STATE: ProjectFormStateType = {
	name: '',
	slug: '',
	description: '',
	teamId: '',
};

const required = (message: string) => (value: string) =>
	value.trim().length > 0 ? null : message;

const minLength = (limit: number, message: string) => (value: string) =>
	value.trim().length >= limit ? null : message;

const slugFormat = (value: string) =>
	SLUG_PATTERN.test(value)
		? null
		: 'Только латинские буквы, цифры и дефис, без пробелов';

export const PROJECT_FORM_VALIDATORS = {
	name: {
		check: (value: string) => {
			const requiredError = required('Название обязательно')(value);
			if (requiredError) return requiredError;
			return minLength(2, 'Минимум 2 символа')(value);
		},
	},
	slug: {
		check: (value: string) => {
			const requiredError = required('Слаг обязателен')(value);
			if (requiredError) return requiredError;
			const minError = minLength(3, 'Минимум 3 символа')(value);
			if (minError) return minError;
			return slugFormat(value);
		},
	},
	teamId: {
		check: required('Укажите команду-владельца'),
	},
};
