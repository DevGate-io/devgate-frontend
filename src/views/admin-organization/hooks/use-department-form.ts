'use client';

import { useForm } from '@mantine/form';
import { DEPARTMENT_FORM_VALIDATORS } from '@/views/admin-organization/models/department-form.constants';
import type { DepartmentFormValuesType } from '@/views/admin-organization/types';

export const useDepartmentForm = (
	initialValues: DepartmentFormValuesType,
	onSubmit: (values: DepartmentFormValuesType) => void,
) => {
	// Initial values are read once: the form is remounted (keyed) per target department.
	const form = useForm<DepartmentFormValuesType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		initialValues,
		validate: {
			name: DEPARTMENT_FORM_VALIDATORS.name.check,
			description: DEPARTMENT_FORM_VALIDATORS.description.check,
		},
	});

	return {
		form,
		handlers: {
			handleSubmit: (values: DepartmentFormValuesType) => onSubmit(values),
		},
	};
};
