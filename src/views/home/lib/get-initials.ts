const WORD_SEPARATOR = /[-_\s]+/;
const MAX_INITIALS = 2;

export const getInitials = (name: string): string =>
	name
		.split(WORD_SEPARATOR)
		.filter(Boolean)
		.slice(0, MAX_INITIALS)
		.map((word) => word.charAt(0))
		.join('')
		.toUpperCase();
