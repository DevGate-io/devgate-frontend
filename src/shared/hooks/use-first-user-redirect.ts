'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { isNeedRegister } from '@/shared/api/auth/is-need-register';
import { pageConfig } from '@/shared/config/page.config';

export const useFirstUserRedirect = () => {
	const router = useRouter();
	const pathname = usePathname();

	useEffect(() => {
		const redirect = async () => {
			let needRegister = false;

			try {
				needRegister = await isNeedRegister();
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
