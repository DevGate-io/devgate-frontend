'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { createActivityPanelSlice } from '@/shared/stores/sidebar/slices/activity-panel-slice';
import { createMobileSlice } from '@/shared/stores/sidebar/slices/mobile-slice';
import { createNavbarSlice } from '@/shared/stores/sidebar/slices/navbar-slice';
import type { SidebarStateType } from '@/shared/stores/sidebar/types';

const SIDEBAR_STORAGE_KEY = 'devgate-sidebar';

export const useSidebarStore = create<SidebarStateType>()(
	persist(
		(...args) => ({
			...createNavbarSlice(...args),
			...createActivityPanelSlice(...args),
			...createMobileSlice(...args),
		}),
		{
			name: SIDEBAR_STORAGE_KEY,
			storage: createJSONStorage(() => localStorage),
			partialize: (state) => ({
				navbar: { isCollapsed: state.navbar.isCollapsed },
				activityPanel: { isCollapsed: state.activityPanel.isCollapsed },
			}),
			merge: (persisted, current) => {
				const saved = persisted as Partial<SidebarStateType> | undefined;

				return {
					...current,
					navbar: { ...current.navbar, ...saved?.navbar },
					activityPanel: { ...current.activityPanel, ...saved?.activityPanel },
				};
			},
		},
	),
);
