'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

const ORGANIZATION_STORAGE_KEY = 'devgate-organization';

type OrganizationStateType = {
	selectedOrganizationId: string | null;
	selectOrganization: (id: string) => void;
};

export const useOrganizationStore = create<OrganizationStateType>()(
	persist(
		(set) => ({
			selectedOrganizationId: null,
			selectOrganization: (id) => set({ selectedOrganizationId: id }),
		}),
		{
			name: ORGANIZATION_STORAGE_KEY,
			storage: createJSONStorage(() => localStorage),
			partialize: (state) => ({
				selectedOrganizationId: state.selectedOrganizationId,
			}),
		},
	),
);
