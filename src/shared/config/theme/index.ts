import { createTheme } from '@mantine/core';
import colors from '@/shared/config/theme/colors';
import { components } from '@/shared/config/theme/components';
import { fontSizes, headings } from '@/shared/config/theme/fonts';
import radius from '@/shared/config/theme/radius';

export { cookieColorSchemeManager } from '@/shared/config/theme/color-scheme-manager';

export const AppTheme = createTheme({
	colors,
	primaryColor: 'lavender',
	primaryShade: { light: 5, dark: 4 },
	fontSizes,
	headings,
	components,
	radius,
	defaultRadius: 'lg',
	shadows: {
		xs: '0 1px 2px rgb(46 32 120 / 6%)',
		sm: '0 1px 2px rgb(46 32 120 / 5%), 0 4px 10px -4px rgb(46 32 120 / 14%)',
		md: '0 1px 2px rgb(46 32 120 / 6%), 0 8px 18px -8px rgb(46 32 120 / 22%)',
		lg: '0 1px 1px rgb(46 32 120 / 5%), 0 3px 6px -2px rgb(46 32 120 / 7%), 0 18px 34px -18px rgb(46 32 120 / 26%)',
		xl: '0 24px 64px -16px rgb(46 32 120 / 30%), 0 8px 16px -8px rgb(46 32 120 / 12%)',
	},
	other: {
		// Navbar/aside widths include the 12px outer gap around the floating rails
		// (rail 256 / collapsed 72 / aside 316).
		appShell: {
			headerHeight: 64,
			navbarWidth: 268,
			navbarWidthCollapsed: 84,
			asideWidth: 328,
			mainPadding: 16,
		},
	},
});
