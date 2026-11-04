'use client';

import { useForm } from '@mantine/form';
import type { ReadmeTemplateType } from '@/entities/readme';
import type { ReadmeTemplateCreateType } from '@/shared/api/readme/create-readme-template';
import { README_TEMPLATE_DEFAULT_CONTENT } from '@/views/admin-readme/constants';

export type ReadmeTemplateFormValuesType = {
	name: string;
	description: string;
	content: string;
	requiredSections: string;
	language: string;
	isDefault: boolean;
	isActive: boolean;
};

export type ReadmeTemplateFormSubmitType = ReadmeTemplateCreateType & {
	isActive?: boolean;
};

type UseReadmeTemplateFormParams = {
	template?: ReadmeTemplateType;
	onSubmit: (dto: ReadmeTemplateFormSubmitType) => Promise<void>;
};

export const useReadmeTemplateForm = ({
	template,
	onSubmit,
}: UseReadmeTemplateFormParams) => {
	const form = useForm<ReadmeTemplateFormValuesType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		initialValues: {
			name: template?.name ?? '',
			description: template?.description ?? '',
			content: template?.content ?? README_TEMPLATE_DEFAULT_CONTENT,
			requiredSections: template?.requiredSections.join(', ') ?? '',
			language: template?.language ?? 'ru',
			isDefault: template?.isDefault ?? false,
			isActive: template?.isActive ?? true,
		},
		validate: {
			name: (value) => (value.trim().length === 0 ? 'Введите название' : null),
			content: (value) =>
				value.trim().length === 0 ? 'Введите содержимое шаблона' : null,
		},
	});

	return {
		form,
		handleSubmit: form.onSubmit(async (values) => {
			await onSubmit({
				name: values.name.trim(),
				description: values.description.trim() || null,
				content: values.content,
				requiredSections: values.requiredSections
					.split(',')
					.map((section) => section.trim())
					.filter(Boolean),
				language: values.language.trim() || 'ru',
				isDefault: values.isDefault,
				isActive: values.isActive,
			});
		}),
	};
};
