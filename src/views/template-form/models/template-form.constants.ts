import { BASE_FORM_DEFAULTS } from '@/shared/lib/form-defaults';
import {
	createNameValidator,
	createRequiredValidator,
	createSlugValidator,
} from '@/shared/lib/form-validators';
import { TEMPLATE_FORM_LABELS } from '@/views/template-form/constants';
import type { TemplateFormStateType } from '@/views/template-form/types';

export const TEMPLATE_FORM_DEFAULT_STATE: TemplateFormStateType = {
	...BASE_FORM_DEFAULTS,
	tags: [],
	integrationId: '',
	templateOwner: '',
	templateRepo: '',
};

export const TEMPLATE_FORM_VALIDATORS = {
	name: createNameValidator('Название обязательно', 'Минимум 2 символа'),
	slug: createSlugValidator('Слаг обязателен', 'Минимум 3 символа'),
	integrationId: createRequiredValidator(
		TEMPLATE_FORM_LABELS.integration.requiredError,
	),
	templateOwner: createRequiredValidator(
		TEMPLATE_FORM_LABELS.repo.requiredError,
	),
	templateRepo: createRequiredValidator(
		TEMPLATE_FORM_LABELS.repo.requiredError,
	),
};
