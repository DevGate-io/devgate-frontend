import {
	CubeIcon,
	FoldersIcon,
	LayoutIcon,
	NotebookIcon,
	ShieldCheckIcon,
	SquaresFourIcon,
	UserCircleIcon,
	UsersThreeIcon,
} from '@phosphor-icons/react';
import { Role } from '@/entities/user';
import { pageConfig } from '@/shared/config/page.config';
import type { SidebarSectionType } from '@/widgets/sidebar/types';

export const SIDEBAR_LABELS = {
	root: 'Основная навигация',
	brand: 'DevGate',
	workspace: 'Workspace',
	system: 'Система',
	recent: 'Недавние',
	backdrop: 'Закрыть панель',
	userMenu: {
		fallbackName: 'Аккаунт',
		profile: 'Профиль',
		logout: 'Выйти',
	},
} as const;

export const ROLE_LABELS: Record<Role, string> = {
	[Role.MEMBER]: 'Участник',
	[Role.ADMIN]: 'Администратор',
	[Role.MANAGER]: 'Менеджер',
	[Role.DEVOPS]: 'DevOps',
	[Role.QA]: 'QA',
};

export const SIDEBAR_SECTIONS: SidebarSectionType[] = [
	{
		id: 'workspace',
		label: SIDEBAR_LABELS.workspace,
		items: [
			{
				id: 'overview',
				label: 'Обзор',
				href: pageConfig.base,
				icon: SquaresFourIcon,
			},
			{
				id: 'catalog',
				label: 'Каталог',
				href: pageConfig.catalog.list,
				icon: CubeIcon,
			},
			{
				id: 'templates',
				label: 'Шаблоны',
				href: pageConfig.templates.list,
				icon: LayoutIcon,
			},
			{
				id: 'teams',
				label: 'Команды',
				href: pageConfig.teams.list,
				icon: UsersThreeIcon,
			},
			{
				id: 'projects',
				label: 'Проекты',
				href: pageConfig.projects.list,
				icon: FoldersIcon,
			},
			{
				id: 'summaries',
				label: 'Саммари',
				href: pageConfig.summaries.list,
				icon: NotebookIcon,
				featureFlag: 'dailySummary',
			},
		],
	},
	{
		id: 'system',
		label: SIDEBAR_LABELS.system,
		items: [
			{
				id: 'admin',
				label: 'Администрирование',
				href: pageConfig.admin.home,
				icon: ShieldCheckIcon,
			},
			{
				id: 'profile',
				label: 'Профиль',
				href: pageConfig.users.profile,
				icon: UserCircleIcon,
			},
		],
	},
];
