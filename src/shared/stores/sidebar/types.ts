export type PanelKeyType = 'navbar' | 'activityPanel';

export type PanelStateType = {
	isCollapsed: boolean;
	toggle: () => void;
	setCollapsed: (value: boolean) => void;
};

export type NavbarSliceType = {
	navbar: PanelStateType;
};

export type ActivityPanelSliceType = {
	activityPanel: PanelStateType;
};

export type MobileSliceType = {
	mobileOpenPanel: PanelKeyType | null;
	openMobile: (panel: PanelKeyType) => void;
	closeMobile: () => void;
	toggleMobile: (panel: PanelKeyType) => void;
};

export type SidebarStateType = NavbarSliceType &
	ActivityPanelSliceType &
	MobileSliceType;
