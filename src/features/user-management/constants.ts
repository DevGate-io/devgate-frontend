import { Role } from '@/entities/user';

export const ROLE_LABEL: Record<Role, string> = {
	[Role.ADMIN]: 'Администратор',
	[Role.MANAGER]: 'Менеджер',
	[Role.DEVOPS]: 'DevOps',
	[Role.QA]: 'QA',
	[Role.MEMBER]: 'Участник',
};

export const ROLE_OPTIONS: Array<{ value: Role; label: string }> = [
	{ value: Role.ADMIN, label: ROLE_LABEL[Role.ADMIN] },
	{ value: Role.MANAGER, label: ROLE_LABEL[Role.MANAGER] },
	{ value: Role.DEVOPS, label: ROLE_LABEL[Role.DEVOPS] },
	{ value: Role.QA, label: ROLE_LABEL[Role.QA] },
	{ value: Role.MEMBER, label: ROLE_LABEL[Role.MEMBER] },
];

export const USER_MANAGEMENT_LABELS = {
	roleLabel: 'Роль',
	updateSuccessTitle: 'Роль обновлена',
	updateErrorTitle: 'Не удалось обновить роль',
	updateErrorMessage: 'Попробуйте ещё раз через несколько секунд.',
	deleteTitle: 'Удалить пользователя',
	deleteConfirm: 'Вы уверены, что хотите удалить пользователя',
	deleteConfirmDetail: 'Это действие нельзя отменить.',
	cancel: 'Отмена',
	delete: 'Удалить',
	deleteSuccessTitle: 'Пользователь удалён',
	deleteSuccessMessage: 'Аккаунт удалён из системы.',
	errorTitle: 'Не удалось выполнить операцию',
	errorMessage: 'Попробуйте ещё раз через несколько секунд.',
} as const;
