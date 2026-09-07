import { ServiceEnvironmentName } from '@/entities/service';
import { BASE_FORM_DEFAULTS } from '@/shared/lib/form-defaults';
import {
	createNameValidator,
	createRequiredValidator,
	createSlugValidator,
} from '@/shared/lib/form-validators';
import type { ServiceFormStateType } from '@/views/service-form/types';

const URL_PATTERN = /^https?:\/\/[^\s]+$/i;

const optionalUrl = (message: string) => (value: string) => {
	if (!value) return null;
	return URL_PATTERN.test(value) ? null : message;
};

export const SERVICE_FORM_DEFAULT_STATE: ServiceFormStateType = {
	...BASE_FORM_DEFAULTS,
	language: '',
	ownerTeamId: '',
	projectId: '',
	repoUrl: '',
	pipelineUrl: '',
	docsUrl: '',
	tags: [],
	environmentNames: [],
};

export const SERVICE_FORM_VALIDATORS = {
	name: createNameValidator('Имя обязательно', 'Минимум 3 символа', 3),
	slug: createSlugValidator('Слаг обязателен', 'Минимум 3 символа'),
	ownerTeamId: createRequiredValidator('Укажите команду-владельца'),
	projectId: createRequiredValidator('Укажите проект'),
	repoUrl: { check: optionalUrl('Должен быть валидный URL (http/https)') },
	pipelineUrl: {
		check: optionalUrl('Должен быть валидный URL (http/https)'),
	},
	docsUrl: { check: optionalUrl('Должен быть валидный URL (http/https)') },
};
