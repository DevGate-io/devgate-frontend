import css from './index.module.css';

export const CHIP_COLOR_CLASS = {
	primary: css.primary,
} as const;

export type ChipVariant = keyof typeof CHIP_COLOR_CLASS;
