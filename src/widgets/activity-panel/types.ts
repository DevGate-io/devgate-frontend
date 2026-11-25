import type { Icon } from '@phosphor-icons/react';

export type ActivityToneType = 'lavender' | 'sky' | 'mint' | 'peach';

export type NotificationToneType = ActivityToneType | 'danger';

export type ActivityItemType = {
	id: string;
	text: string;
	occurredAt: string;
	occurredAtLabel: string;
	tone: ActivityToneType;
};

export type ContactItemType = {
	id: string;
	name: string;
	role: string;
	initials: string;
	tone: ActivityToneType;
	isOnline: boolean;
};

export type NotificationAppearanceType = {
	tone: NotificationToneType;
	icon: Icon;
};

export type NotificationAppearanceRuleType = NotificationAppearanceType & {
	// Matched as prefixes of the action's segments (`service.created` → `service`, `created`).
	keywords: string[];
};
