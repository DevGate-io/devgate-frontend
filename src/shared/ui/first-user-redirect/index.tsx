'use client';

import type { PropsWithChildren } from 'react';
import { useFirstUserRedirect } from '@/shared/hooks/use-first-user-redirect';

export const FirstUserRedirect = ({ children }: PropsWithChildren) => {
	useFirstUserRedirect();

	return children;
};
