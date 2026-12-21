'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { authRepository } from '@/shared/api/auth/repository';
import { pageConfig } from '@/shared/config/page.config';

export const useFirstUserRedirect = () => {
	const router = useRouter();
	const pathname = usePathname();

	useEffect(() => {
		const redirect = async () => {
			let needRegister = false;

			try {
				needRegister = await authRepository.isNeedRegister();
			} catch {
				return;
			}

			const target = needRegister
				? pageConfig.auth.register
				: pageConfig.auth.login;

			if (pathname !== target) {
				router.replace(target);
			}
		};

		void redirect();
	}, [pathname, router]);
};
