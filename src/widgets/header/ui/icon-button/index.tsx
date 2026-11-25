import Link from 'next/link';
import type { ButtonHTMLAttributes, FC, PropsWithChildren } from 'react';
import css from './index.module.css';

type IconButtonProps = PropsWithChildren<{
	ariaLabel: string;
	href?: string;
	current?: boolean;
	onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
	withIndicator?: boolean;
}>;

export const IconButton: FC<IconButtonProps> = ({
	ariaLabel,
	href,
	current = false,
	onClick,
	withIndicator = false,
	children,
}) => {
	const content = (
		<>
			{children}
			{withIndicator && <span className={css.indicator} aria-hidden='true' />}
		</>
	);

	if (href) {
		return (
			<Link
				aria-current={current ? 'page' : undefined}
				aria-label={ariaLabel}
				className={css.root}
				href={href}
			>
				{content}
			</Link>
		);
	}

	return (
		<button
			type='button'
			className={css.root}
			onClick={onClick}
			aria-label={ariaLabel}
		>
			{content}
		</button>
	);
};
