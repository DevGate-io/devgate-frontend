import { MAX_DEPARTMENT_DEPTH } from '@/entities/organization';

export const ADMIN_ORGANIZATION_LABELS = {
	title: 'Организация',
	emptyTitle: 'Организация ещё не создана',
	emptyDescription:
		'Создайте организацию — после этого здесь появится её структура.',
	setupLink: 'Создать организацию',
	departmentsTitle: 'Структура',
	departmentsDescription: `Отделы и подотделы организации. Вложенность — до ${MAX_DEPARTMENT_DEPTH} уровней.`,
	departmentsEmpty: 'Отделов пока нет',
	addDepartment: 'Добавить отдел',
	addSubdepartment: (name: string) => `Добавить подотдел в «${name}»`,
	editDepartment: (name: string) => `Изменить отдел «${name}»`,
	deleteDepartment: (name: string) => `Удалить отдел «${name}»`,
	errorTitle: 'Не удалось сохранить изменения',
	errorMessage: 'Проверьте данные и попробуйте ещё раз',
} as const;

export const DEPARTMENT_FORM_LABELS = {
	createTitle: 'Новый отдел',
	createChildTitle: (parentName: string) => `Новый подотдел в «${parentName}»`,
	editTitle: 'Изменить отдел',
	name: 'Название',
	namePlaceholder: 'Например, Разработка',
	description: 'Описание',
	descriptionPlaceholder: 'Чем занимается отдел',
	cancel: 'Отмена',
	create: 'Создать',
	save: 'Сохранить',
	createSuccessTitle: 'Отдел создан',
	createSuccessMessage: 'Структура организации обновлена.',
	updateSuccessTitle: 'Отдел обновлён',
	updateSuccessMessage: 'Изменения сохранены.',
} as const;

export const DELETE_DEPARTMENT_LABELS = {
	title: 'Удалить отдел',
	confirmation: (name: string, nestedCount: number) =>
		nestedCount > 0
			? `Отдел «${name}» будет удалён вместе со всеми вложенными подотделами (${nestedCount}). Действие необратимо.`
			: `Отдел «${name}» будет удалён. Действие необратимо.`,
	cancel: 'Отмена',
	confirm: 'Удалить',
	successTitle: 'Отдел удалён',
	successMessage: 'Структура организации обновлена.',
	hasTeams: 'Сначала перенесите команды этого отдела и его подотделов.',
} as const;
