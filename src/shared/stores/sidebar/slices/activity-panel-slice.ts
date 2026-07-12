import type { StateCreator } from 'zustand';
import type {
	ActivityPanelSliceType,
	SidebarStateType,
} from '@/shared/stores/sidebar/types';

export const createActivityPanelSlice: StateCreator<
	SidebarStateType,
	[['zustand/persist', unknown]],
	[],
	ActivityPanelSliceType
> = (set) => ({
	activityPanel: {
		isCollapsed: false,
		toggle: () =>
			set((state) => ({
				activityPanel: {
					...state.activityPanel,
					isCollapsed: !state.activityPanel.isCollapsed,
				},
			})),
		setCollapsed: (value) =>
			set((state) => ({
				activityPanel: { ...state.activityPanel, isCollapsed: value },
			})),
	},
});
