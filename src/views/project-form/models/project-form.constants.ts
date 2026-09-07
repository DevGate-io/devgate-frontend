import { BASE_FORM_DEFAULTS } from '@/shared/lib/form-defaults';
import {
	createNameValidator,
	createRequiredValidator,
	createSlugValidator,
} from '@/shared/lib/form-validators';
import type { ProjectFormStateType } from '@/views/project-form/types';

export const PROJECT_FORM_DEFAULT_STATE: ProjectFormStateType = {
	...BASE_FORM_DEFAULTS,
	teamId: '',
};

export const PROJECT_FORM_VALIDATORS = {
	name: createNameValidator('Название обязательно', 'Минимум 2 символа'),
	slug: createSlugValidator('Слаг обязателен', 'Минимум 3 символа'),
	teamId: createRequiredValidator('Укажите команду-владельца'),
};
