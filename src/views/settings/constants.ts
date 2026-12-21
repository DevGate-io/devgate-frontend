import { pageConfig } from '@/shared/config/page.config';
import type { SettingsSectionType } from './types';

export const SETTINGS_LABELS = {
	nav: 'Разделы настроек',
} as const;

export const SETTINGS_SECTIONS: SettingsSectionType[] = [
	{
		id: 'notifications',
		title: 'Уведомления',
		href: pageConfig.settings.notifications,
		adminOnly: false,
	},
	{
		id: 'llm',
		title: 'LLM',
		href: pageConfig.settings.llm,
		adminOnly: true,
	},
];
