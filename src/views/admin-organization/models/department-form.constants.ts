import {
	ORGANIZATION_DESCRIPTION_MAX_LENGTH,
	ORGANIZATION_NAME_MAX_LENGTH,
} from '@/entities/organization';
import type { DepartmentFormValuesType } from '@/views/admin-organization/types';

export const DEPARTMENT_FORM_DEFAULT_VALUES: DepartmentFormValuesType = {
	name: '',
	description: '',
};

export const DEPARTMENT_FORM_VALIDATORS = {
	name: {
		check: (value: string) => {
			const trimmed = value.trim();

			if (trimmed.length === 0) return 'Укажите название отдела';

			return trimmed.length <= ORGANIZATION_NAME_MAX_LENGTH
				? null
				: `Не длиннее ${ORGANIZATION_NAME_MAX_LENGTH} символов`;
		},
	},
	description: {
		check: (value: string) =>
			value.trim().length <= ORGANIZATION_DESCRIPTION_MAX_LENGTH
				? null
				: `Не длиннее ${ORGANIZATION_DESCRIPTION_MAX_LENGTH} символов`,
	},
};
