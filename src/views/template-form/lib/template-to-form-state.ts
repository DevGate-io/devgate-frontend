import type { TemplateType } from '@/entities/template';
import type { TemplateFormStateType } from '@/views/template-form/types';

export const templateToFormState = (
	template: TemplateType,
): TemplateFormStateType => {
	return {
		name: template.name,
		slug: template.slug,
		description: template.description,
		tags: template.tags,
		integrationId: template.integrationId,
		templateOwner: template.templateOwner,
		templateRepo: template.templateRepo,
	};
};
