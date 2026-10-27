import {
	MAX_DEPARTMENT_DEPTH,
	ORGANIZATION_DESCRIPTION_MAX_LENGTH,
	ORGANIZATION_NAME_MAX_LENGTH,
} from '@/entities/organization';
import type { OrganizationSetupFormStateType } from '@/features/organization-setup-form/types';

export const DEPARTMENTS_ROOT_PATH = 'departments';

export const ORGANIZATION_SETUP_FORM_DEFAULT_STATE: OrganizationSetupFormStateType =
	{
		name: '',
		description: '',
		departments: [],
	};

const checkName = (requiredMessage: string) => (value: string) => {
	const trimmed = value.trim();

	if (trimmed.length === 0) return requiredMessage;

	return trimmed.length <= ORGANIZATION_NAME_MAX_LENGTH
		? null
		: `Не длиннее ${ORGANIZATION_NAME_MAX_LENGTH} символов`;
};

export const ORGANIZATION_SETUP_FORM_VALIDATORS = {
	name: {
		check: checkName('Укажите название организации'),
	},
	description: {
		check: (value: string) =>
			value.trim().length <= ORGANIZATION_DESCRIPTION_MAX_LENGTH
				? null
				: `Не длиннее ${ORGANIZATION_DESCRIPTION_MAX_LENGTH} символов`,
	},
	departmentName: {
		check: checkName('Укажите название отдела'),
	},
};

export const ORGANIZATION_SETUP_FORM_LABELS = {
	organizationLegend: 'Организация',
	name: 'Название',
	namePlaceholder: 'ООО «Ромашка»',
	description: 'Описание',
	descriptionPlaceholder: 'Чем занимается организация',
	departmentsLegend: 'Подотделы',
	departmentsHint: `Необязательно: структуру можно описать сейчас или позже. Вложенность — до ${MAX_DEPARTMENT_DEPTH} уровней.`,
	departmentName: 'Название отдела',
	departmentNamePlaceholder: 'Например, Разработка',
	addDepartment: 'Добавить отдел',
	addSubdepartment: 'Добавить подотдел',
	removeDepartment: 'Удалить отдел',
	submit: 'Создать организацию',
	successTitle: 'Организация создана',
	successMessage: 'Пространство DevGate готово к работе',
	errorTitle: 'Не удалось создать организацию',
	errorMessage: 'Проверьте данные и попробуйте ещё раз',
} as const;
