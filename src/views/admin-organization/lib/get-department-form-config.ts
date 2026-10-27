import { DEPARTMENT_FORM_LABELS } from '@/views/admin-organization/constants';
import { DEPARTMENT_FORM_DEFAULT_VALUES } from '@/views/admin-organization/models/department-form.constants';
import type {
	DepartmentFormConfigType,
	DepartmentModalStateType,
} from '@/views/admin-organization/types';

export const getDepartmentFormConfig = (
	modal: DepartmentModalStateType,
): DepartmentFormConfigType => {
	if (modal.kind === 'edit') {
		return {
			opened: true,
			formKey: `edit-${modal.department.id}`,
			title: DEPARTMENT_FORM_LABELS.editTitle,
			submitLabel: DEPARTMENT_FORM_LABELS.save,
			initialValues: {
				name: modal.department.name,
				description: modal.department.description,
			},
		};
	}

	if (modal.kind === 'create') {
		return {
			opened: true,
			formKey: `create-${modal.parent?.id ?? 'root'}`,
			title: modal.parent
				? DEPARTMENT_FORM_LABELS.createChildTitle(modal.parent.name)
				: DEPARTMENT_FORM_LABELS.createTitle,
			submitLabel: DEPARTMENT_FORM_LABELS.create,
			initialValues: DEPARTMENT_FORM_DEFAULT_VALUES,
		};
	}

	return {
		opened: false,
		formKey: 'closed',
		title: '',
		submitLabel: DEPARTMENT_FORM_LABELS.create,
		initialValues: DEPARTMENT_FORM_DEFAULT_VALUES,
	};
};
