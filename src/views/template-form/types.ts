import type { BaseFormFieldsType } from '@/shared/types/form';

export type TemplateFormStateType = BaseFormFieldsType & {
	tags: string[];
	integrationId: string;
	templateOwner: string;
	templateRepo: string;
};
