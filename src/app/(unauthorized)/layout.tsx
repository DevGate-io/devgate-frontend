import type { FC, PropsWithChildren } from 'react';
import { FirstUserRedirect } from '@/shared/ui/first-user-redirect';

const UnauthorizedLayout: FC<PropsWithChildren> = ({ children }) => {
	return (
		<main className='main'>
			<FirstUserRedirect>{children}</FirstUserRedirect>
		</main>
	);
};

export default UnauthorizedLayout;
