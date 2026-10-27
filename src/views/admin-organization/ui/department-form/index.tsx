'use client';

import { Button, Textarea, TextInput } from '@mantine/core';
import type { FC } from 'react';
import { DEPARTMENT_FORM_LABELS } from '@/views/admin-organization/constants';
import { useDepartmentForm } from '@/views/admin-organization/hooks/use-department-form';
import type { DepartmentFormValuesType } from '@/views/admin-organization/types';
import css from './index.module.css';

type DepartmentFormProps = {
	initialValues: DepartmentFormValuesType;
	submitLabel: string;
	loading: boolean;
	onCancel: () => void;
	onSubmit: (values: DepartmentFormValuesType) => void;
};

export const DepartmentForm: FC<DepartmentFormProps> = ({
	initialValues,
	submitLabel,
	loading,
	onCancel,
	onSubmit,
}) => {
	const { form, handlers } = useDepartmentForm(initialValues, onSubmit);

	return (
		<form onSubmit={form.onSubmit(handlers.handleSubmit)}>
			<fieldset className={css.fields}>
				<TextInput
					{...form.getInputProps('name')}
					key={form.key('name')}
					label={DEPARTMENT_FORM_LABELS.name}
					placeholder={DEPARTMENT_FORM_LABELS.namePlaceholder}
					radius='md'
					size='sm'
					required
					data-autofocus
				/>

				<Textarea
					{...form.getInputProps('description')}
					key={form.key('description')}
					label={DEPARTMENT_FORM_LABELS.description}
					placeholder={DEPARTMENT_FORM_LABELS.descriptionPlaceholder}
					radius='md'
					size='sm'
					autosize
					minRows={2}
					maxRows={5}
				/>
			</fieldset>

			<footer className={css.actions}>
				<Button
					type='button'
					variant='default'
					radius='md'
					size='sm'
					disabled={loading}
					onClick={onCancel}
				>
					{DEPARTMENT_FORM_LABELS.cancel}
				</Button>
				<Button type='submit' loading={loading} radius='md' size='sm'>
					{submitLabel}
				</Button>
			</footer>
		</form>
	);
};
