'use client';

import type { PropsWithChildren } from 'react';
import { useOrganizationSetupGate } from '@/features/organization-setup-gate/hooks/use-organization-setup-gate';

export const OrganizationSetupGate = ({ children }: PropsWithChildren) => {
	useOrganizationSetupGate();

	return children;
};
