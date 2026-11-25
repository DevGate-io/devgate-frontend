import type { SettingsSectionType } from '../types';

export const getVisibleSections = (
	sections: SettingsSectionType[],
	isAdmin: boolean,
): SettingsSectionType[] =>
	isAdmin ? sections : sections.filter((section) => !section.adminOnly);
