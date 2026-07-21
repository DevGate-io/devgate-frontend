import { buildCreateTemplateDto } from '@/views/template-form/lib/build-create-template-dto';
import type { TemplateFormStateType } from '@/views/template-form/types';

export const buildUpdateTemplateDto = (state: TemplateFormStateType) =>
	buildCreateTemplateDto(state);
