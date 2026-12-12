export const isEmptyContent = <TData>(
	data: NonNullable<TData>,
	isEmpty?: (data: NonNullable<TData>) => boolean,
): boolean =>
	isEmpty ? isEmpty(data) : Array.isArray(data) && data.length === 0;
