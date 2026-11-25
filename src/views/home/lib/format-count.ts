const COUNT_FORMATTER = new Intl.NumberFormat('ru-RU');

export const formatCount = (value: number): string =>
	COUNT_FORMATTER.format(value);

export const formatSignedDelta = (value: number): string => {
	if (value === 0) return '±0';

	return `${value > 0 ? '+' : '−'}${formatCount(Math.abs(value))}`;
};
