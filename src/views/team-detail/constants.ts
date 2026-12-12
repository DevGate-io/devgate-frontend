import { TeamRole } from '@/entities/team';

export const TEAM_DETAIL_LABELS = {
	createdAt: 'Создана',
	membersTitle: 'Состав',
	membersEmpty: 'В команде пока нет участников.',
	servicesTitle: 'Сервисы во владении',
	servicesEmpty: 'У команды пока нет сервисов в каталоге.',
	roleLabel: 'Роль',
	memberMissing: 'Пользователь не найден',
	openService: 'Открыть сервис',
	memberEmail: 'Email',
	healthEmpty: 'У команды пока нет сервисов в каталоге.',
	addMember: 'Добавить участника',
	addMemberTitle: 'Добавление участника',
	addMemberUserLabel: 'Пользователь',
	addMemberUserPlaceholder: 'Выберите пользователя',
	addMemberRoleLabel: 'Роль в команде',
	memberAddedTitle: 'Участник добавлен',
	memberAddedMessage: 'Пользователь «{name}» добавлен в команду.',
	memberAddErrorTitle: 'Не удалось добавить участника',
	memberAddError: 'Попробуйте ещё раз.',
	removeMember: 'Удалить участника',
	memberRemovedTitle: 'Участник удалён',
	memberRemovedMessage: 'Пользователь «{name}» удалён из команды.',
	memberRemoveErrorTitle: 'Не удалось удалить участника',
	memberRemoveError: 'Попробуйте ещё раз.',
	memberRoleUpdateErrorTitle: 'Не удалось изменить роль',
	memberRoleUpdateError: 'Попробуйте ещё раз.',
	editTeam: 'Редактировать',
	deleteTeam: 'Удалить команду',
	deleteConfirmTitle: 'Удаление команды',
	deleteConfirmMessage:
		'Вы уверены, что хотите удалить команду «{name}»? Это действие нельзя отменить.',
	deleteSuccessTitle: 'Команда удалена',
	deleteSuccessMessage: 'Команда удалена из каталога.',
	deleteErrorTitle: 'Не удалось удалить команду',
	deleteError: 'Попробуйте ещё раз.',
	cancel: 'Отмена',
} as const;

export const ROLE_LABEL: Record<TeamRole, string> = {
	[TeamRole.OWNER]: 'Владелец',
	[TeamRole.MAINTAINER]: 'Maintainer',
	[TeamRole.MEMBER]: 'Участник',
};

export const ROLE_COLOR: Record<TeamRole, string> = {
	[TeamRole.OWNER]: 'lavender',
	[TeamRole.MAINTAINER]: 'sky',
	[TeamRole.MEMBER]: 'gray',
};

export const TEAM_ROLE_OPTIONS = [
	{ value: TeamRole.MEMBER, label: ROLE_LABEL[TeamRole.MEMBER] },
	{ value: TeamRole.MAINTAINER, label: ROLE_LABEL[TeamRole.MAINTAINER] },
	{ value: TeamRole.OWNER, label: ROLE_LABEL[TeamRole.OWNER] },
];

export const ROLE_ORDER: Record<TeamRole, number> = {
	[TeamRole.OWNER]: 0,
	[TeamRole.MAINTAINER]: 1,
	[TeamRole.MEMBER]: 2,
};
