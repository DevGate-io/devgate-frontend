import type { FeatureFlagsType } from '@/shared/config/feature-flags/types';

export type SidebarItemType = {
	id: string;
	label: string;
	href: string;
	featureFlag?: keyof FeatureFlagsType;
};

export type SidebarSectionType = {
	id: string;
	label: string;
	items: SidebarItemType[];
};
