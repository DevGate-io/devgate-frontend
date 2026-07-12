import type { StateCreator } from 'zustand';
import type {
	NavbarSliceType,
	SidebarStateType,
} from '@/shared/stores/sidebar/types';

export const createNavbarSlice: StateCreator<
	SidebarStateType,
	[['zustand/persist', unknown]],
	[],
	NavbarSliceType
> = (set) => ({
	navbar: {
		isCollapsed: false,
		toggle: () =>
			set((state) => ({
				navbar: { ...state.navbar, isCollapsed: !state.navbar.isCollapsed },
			})),
		setCollapsed: (value) =>
			set((state) => ({
				navbar: { ...state.navbar, isCollapsed: value },
			})),
	},
});
