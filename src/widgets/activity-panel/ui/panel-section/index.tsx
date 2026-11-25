import { type FC, type ReactNode, useId } from 'react';
import css from './index.module.css';

type PanelSectionProps = {
	title: string;
	addon?: ReactNode;
	children: ReactNode;
};

export const PanelSection: FC<PanelSectionProps> = ({
	title,
	addon,
	children,
}) => {
	const titleId = useId();

	return (
		<section className={css.root} aria-labelledby={titleId}>
			<header className={css.header}>
				<h3 id={titleId} className={css.title}>
					{title}
				</h3>
				{addon}
			</header>
			{children}
		</section>
	);
};
