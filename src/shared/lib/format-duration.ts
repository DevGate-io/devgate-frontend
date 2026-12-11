export const formatDuration = (ms: number): string => {
	const safe = Math.max(0, Math.round(ms));
	if (safe < 1000) {
		return `${safe} мс`;
	}
	if (safe < 60_000) {
		return `${(safe / 1000).toFixed(1).replace('.', ',')} с`;
	}
	const minutes = Math.floor(safe / 60_000);
	const seconds = Math.round((safe % 60_000) / 1000);
	return seconds === 0 ? `${minutes} мин` : `${minutes} мин ${seconds} с`;
};
