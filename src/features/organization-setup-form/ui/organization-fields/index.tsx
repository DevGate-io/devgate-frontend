import { Textarea, TextInput } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import { ORGANIZATION_SETUP_FORM_LABELS } from '@/features/organization-setup-form/models/organization-setup-form.constants';
import type { OrganizationSetupFormStateType } from '@/features/organization-setup-form/types';

type OrganizationFieldsProps = {
	form: UseFormReturnType<OrganizationSetupFormStateType>;
};

export const OrganizationFields: FC<OrganizationFieldsProps> = ({ form }) => {
	return (
		<>
			<TextInput
				{...form.getInputProps('name')}
				key={form.key('name')}
				label={ORGANIZATION_SETUP_FORM_LABELS.name}
				placeholder={ORGANIZATION_SETUP_FORM_LABELS.namePlaceholder}
				required
			/>

			<Textarea
				{...form.getInputProps('description')}
				key={form.key('description')}
				label={ORGANIZATION_SETUP_FORM_LABELS.description}
				placeholder={ORGANIZATION_SETUP_FORM_LABELS.descriptionPlaceholder}
				autosize
				minRows={2}
				maxRows={4}
			/>
		</>
	);
};
