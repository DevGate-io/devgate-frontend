import type { FC, ReactNode } from 'react';
import css from './index.module.css';

type EmptyStateProps = {
	title: string;
	description?: string;
	actions?: ReactNode;
	variant?: 'card' | 'inline';
};

export const EmptyState: FC<EmptyStateProps> = ({
	title,
	description,
	actions,
	variant = 'card',
}) => {
	if (variant === 'inline') {
		return <p className={css.inline}>{title}</p>;
	}

	return (
		<section className={css.root}>
			<h2 className={css.title}>{title}</h2>
			{description && <p className={css.description}>{description}</p>}
			{actions && <div className={css.actions}>{actions}</div>}
		</section>
	);
};
