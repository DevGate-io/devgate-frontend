export const formatLabel = (
	template: string,
	values: Record<string, string | number>,
): string =>
	template.replace(/\{(\w+)\}/g, (placeholder, key) =>
		key in values ? String(values[key]) : placeholder,
	);
