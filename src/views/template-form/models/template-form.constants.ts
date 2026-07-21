import { TEMPLATE_FORM_LABELS } from '@/views/template-form/constants';
import type { TemplateFormStateType } from '@/views/template-form/types';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const TEMPLATE_FORM_DEFAULT_STATE: TemplateFormStateType = {
	name: '',
	slug: '',
	description: '',
	tags: [],
	integrationId: '',
	templateOwner: '',
	templateRepo: '',
};

const required = (message: string) => (value: string) =>
	value.trim().length > 0 ? null : message;

const minLength = (limit: number, message: string) => (value: string) =>
	value.trim().length >= limit ? null : message;

const slugFormat = (value: string) =>
	SLUG_PATTERN.test(value)
		? null
		: 'Только латинские буквы, цифры и дефис, без пробелов';

export const TEMPLATE_FORM_VALIDATORS = {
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
	integrationId: {
		check: required(TEMPLATE_FORM_LABELS.integrationRequiredError),
	},
	templateOwner: {
		check: required(TEMPLATE_FORM_LABELS.repoRequiredError),
	},
	templateRepo: {
		check: required(TEMPLATE_FORM_LABELS.repoRequiredError),
	},
};
