const MAX_INITIALS = 2;

// "Acme Platform" → "AP", "Acme" → "A".
export const getOrganizationInitials = (name: string): string =>
	name
		.trim()
		.split(/[\s_-]+/)
		.filter(Boolean)
		.slice(0, MAX_INITIALS)
		.map((part) => part.charAt(0).toUpperCase())
		.join('');
