import { Textarea, TextInput } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import type { BaseFormFieldsType } from '@/shared/types/form';

type BaseFormFieldsLabels = {
	name: { label: string; placeholder: string };
	slug: { label: string; placeholder: string; description: string };
	descriptionField: { label: string; placeholder: string };
};

type BaseFormFieldsProps<T extends BaseFormFieldsType> = {
	form: UseFormReturnType<T>;
	labels: BaseFormFieldsLabels;
	descriptionClassName?: string;
};

export const BaseFormFields = <T extends BaseFormFieldsType>({
	form,
	labels,
	descriptionClassName,
}: BaseFormFieldsProps<T>): ReturnType<FC> => {
	return (
		<>
			<TextInput
				{...form.getInputProps('name')}
				label={labels.name.label}
				placeholder={labels.name.placeholder}
				required
			/>
			<TextInput
				{...form.getInputProps('slug')}
				label={labels.slug.label}
				placeholder={labels.slug.placeholder}
				description={labels.slug.description}
				required
			/>
			<Textarea
				{...form.getInputProps('description')}
				label={labels.descriptionField.label}
				placeholder={labels.descriptionField.placeholder}
				autosize
				minRows={2}
				maxRows={4}
				className={descriptionClassName}
			/>
		</>
	);
};
