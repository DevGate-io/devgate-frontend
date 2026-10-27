import type { FC, PropsWithChildren } from 'react';

const OnboardingLayout: FC<PropsWithChildren> = ({ children }) => {
	return <main className='main'>{children}</main>;
};

export default OnboardingLayout;
