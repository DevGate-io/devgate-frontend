'use client';

import { Button } from '@mantine/core';
import clsx from 'clsx';
import type { FC } from 'react';
import { useOrganizationSetupForm } from '@/features/organization-setup-form/hooks/use-organization-setup-form';
import { ORGANIZATION_SETUP_FORM_LABELS } from '@/features/organization-setup-form/models/organization-setup-form.constants';
import { DepartmentsSection } from '@/features/organization-setup-form/ui/departments-section';
import { OrganizationFields } from '@/features/organization-setup-form/ui/organization-fields';
import css from './index.module.css';

type OrganizationSetupFormProps = {
	redirectTo: string;
	className?: string;
};

export const OrganizationSetupForm: FC<OrganizationSetupFormProps> = ({
	redirectTo,
	className,
}) => {
	const { form, handlers, state } = useOrganizationSetupForm(redirectTo);

	return (
		<form
			className={clsx(css.form, className)}
			onSubmit={form.onSubmit(handlers.handleSubmit)}
		>
			<fieldset className={css.fieldset}>
				<legend className={css.legend}>
					{ORGANIZATION_SETUP_FORM_LABELS.organizationLegend}
				</legend>
				<OrganizationFields form={form} />
			</fieldset>

			<fieldset className={css.fieldset}>
				<legend className={css.legend}>
					{ORGANIZATION_SETUP_FORM_LABELS.departmentsLegend}
				</legend>
				<DepartmentsSection
					form={form}
					onAddDepartment={handlers.handleAddDepartment}
					onRemoveDepartment={handlers.handleRemoveDepartment}
				/>
			</fieldset>

			<Button type='submit' loading={state.isLoading}>
				{ORGANIZATION_SETUP_FORM_LABELS.submit}
			</Button>
		</form>
	);
};
