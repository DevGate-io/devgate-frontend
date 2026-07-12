import type { FC, PropsWithChildren } from 'react';
import css from './index.module.css';

type MetaItemProps = PropsWithChildren<{
	label: string;
}>;

export const MetaItem: FC<MetaItemProps> = ({ label, children }) => {
	return (
		<div className={css.root}>
			<dt className={css.label}>{label}</dt>
			<dd className={css.value}>{children}</dd>
		</div>
	);
};
