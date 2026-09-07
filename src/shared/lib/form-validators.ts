export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const required = (message: string) => (value: string) =>
	value.trim().length > 0 ? null : message;

const minLength = (limit: number, message: string) => (value: string) =>
	value.trim().length >= limit ? null : message;

const slugFormat = (message?: string) => (value: string) =>
	SLUG_PATTERN.test(value)
		? null
		: (message ?? 'Только латинские буквы, цифры и дефис, без пробелов');

export const createNameValidator = (
	requiredMsg: string,
	minMsg: string,
	minLen = 2,
) => ({
	check: (value: string) => {
		const requiredError = required(requiredMsg)(value);
		if (requiredError) return requiredError;
		return minLength(minLen, minMsg)(value);
	},
});

export const createSlugValidator = (
	requiredMsg: string,
	minMsg: string,
	minLen = 3,
) => ({
	check: (value: string) => {
		const requiredError = required(requiredMsg)(value);
		if (requiredError) return requiredError;
		const minError = minLength(minLen, minMsg)(value);
		if (minError) return minError;
		return slugFormat()(value);
	},
});

export const createRequiredValidator = (message: string) => ({
	check: required(message),
});

export const trimOrUndefined = (value: string): string | undefined => {
	const trimmed = value.trim();
	return trimmed.length > 0 ? trimmed : undefined;
};
