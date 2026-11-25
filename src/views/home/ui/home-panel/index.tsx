import type { FC, ReactNode } from 'react';
import css from './index.module.css';

type HomePanelProps = {
	titleId: string;
	title: string;
	subtitle: string;
	action?: ReactNode;
	children: ReactNode;
};

/** Raised panel shell shared by the home content blocks. */
export const HomePanel: FC<HomePanelProps> = ({
	titleId,
	title,
	subtitle,
	action,
	children,
}) => {
	return (
		<section className={css.root} aria-labelledby={titleId}>
			<header className={css.head}>
				<hgroup className={css.heading}>
					<h2 id={titleId} className={css.title}>
						{title}
					</h2>
					<p className={css.subtitle}>{subtitle}</p>
				</hgroup>
				{action}
			</header>
			{children}
		</section>
	);
};
