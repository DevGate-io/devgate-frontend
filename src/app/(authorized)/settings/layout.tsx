import type { PropsWithChildren } from 'react';
import { SettingsLayoutView } from '@/views/settings';

const SettingsLayout = ({ children }: PropsWithChildren) => (
	<SettingsLayoutView>{children}</SettingsLayoutView>
);

export default SettingsLayout;
