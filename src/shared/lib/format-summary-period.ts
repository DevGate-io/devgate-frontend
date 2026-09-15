const DATETIME_FORMATTER = new Intl.DateTimeFormat('ru-RU', {
	day: 'numeric',
	month: 'short',
	hour: '2-digit',
	minute: '2-digit',
});

const formatOrRaw = (iso: string): string => {
	const date = new Date(iso);
	return Number.isNaN(date.getTime()) ? iso : DATETIME_FORMATTER.format(date);
};

export const formatSummaryPeriod = (
	periodStart: string,
	periodEnd: string,
): string => `${formatOrRaw(periodStart)} — ${formatOrRaw(periodEnd)}`;
