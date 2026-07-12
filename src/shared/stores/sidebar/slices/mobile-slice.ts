import type { StateCreator } from 'zustand';
import type {
	MobileSliceType,
	SidebarStateType,
} from '@/shared/stores/sidebar/types';

export const createMobileSlice: StateCreator<
	SidebarStateType,
	[['zustand/persist', unknown]],
	[],
	MobileSliceType
> = (set) => ({
	mobileOpenPanel: null,
	openMobile: (panel) => set({ mobileOpenPanel: panel }),
	closeMobile: () => set({ mobileOpenPanel: null }),
	toggleMobile: (panel) =>
		set((state) => ({
			mobileOpenPanel: state.mobileOpenPanel === panel ? null : panel,
		})),
});
