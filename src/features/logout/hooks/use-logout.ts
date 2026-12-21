'use client';

import { useTransition } from 'react';
import { authRepository } from '@/shared/api/auth/repository';

export const useLogout = () => {
	const [isPending, startTransition] = useTransition();

	const handleLogout = () => {
		startTransition(async () => {
			await authRepository.logout();
		});
	};

	return { isPending, handleLogout };
};
