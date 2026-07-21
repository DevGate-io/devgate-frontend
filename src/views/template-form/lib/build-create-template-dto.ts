import type { CreateTemplateDtoType } from '@/shared/api/templates/create-template';
import type { TemplateFormStateType } from '@/views/template-form/types';

const trimOrUndefined = (value: string): string | undefined => {
	const trimmed = value.trim();
	return trimmed.length > 0 ? trimmed : undefined;
};

export const buildCreateTemplateDto = (
	state: TemplateFormStateType,
): CreateTemplateDtoType => {
	return {
		name: state.name.trim(),
		slug: state.slug.trim(),
		description: trimOrUndefined(state.description),
		tags: state.tags,
		integrationId: state.integrationId.trim(),
		templateOwner: state.templateOwner.trim(),
		templateRepo: state.templateRepo.trim(),
	};
};
