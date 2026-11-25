import type { FC, PropsWithChildren } from 'react';
import css from './index.module.css';
import { SettingsNav } from './ui/settings-nav';

export const SettingsLayoutView: FC<PropsWithChildren> = ({ children }) => (
	<div className={css.root}>
		<SettingsNav />
		<div className={css.content}>{children}</div>
	</div>
);
