import type { ButtonHTMLAttributes, FC, PropsWithChildren } from 'react';
import css from './index.module.css';

type IconButtonProps = PropsWithChildren<{
	ariaLabel: string;
	onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
	withIndicator?: boolean;
}>;

export const IconButton: FC<IconButtonProps> = ({
	ariaLabel,
	onClick,
	withIndicator = false,
	children,
}) => {
	return (
		<button
			type='button'
			className={css.root}
			onClick={onClick}
			aria-label={ariaLabel}
		>
			{children}
			{withIndicator && <span className={css.indicator} aria-hidden='true' />}
		</button>
	);
};
