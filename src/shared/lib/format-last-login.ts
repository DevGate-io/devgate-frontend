const FORMATTER = new Intl.DateTimeFormat('ru-RU', {
	day: 'numeric',
	month: 'long',
	year: 'numeric',
	hour: '2-digit',
	minute: '2-digit',
});

export const formatLastLogin = (
	iso: string | undefined,
	fallback: string,
): string => {
	if (!iso) {
		return fallback;
	}

	return FORMATTER.format(new Date(iso));
};
