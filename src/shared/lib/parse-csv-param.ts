export const parseCsvParam = (raw: string | null): string[] =>
	raw ? raw.split(',').filter(Boolean) : [];
