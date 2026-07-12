export const BREAKPOINTS = {
	tablet: 1023,
	mobile: 767,
};

export const MEDIA_QUERIES = {
	tablet: `(max-width: ${BREAKPOINTS.tablet}px)`,
	mobile: `(max-width: ${BREAKPOINTS.mobile}px)`,
};

export const APP_SHELL_BREAKPOINTS = {
	navbar: `${BREAKPOINTS.mobile + 1}px`,
	aside: `${BREAKPOINTS.tablet + 1}px`,
};
