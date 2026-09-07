import type { Metadata } from 'next';

export const FAVICONS_CONFIG: Metadata['icons'] = {
	icon: [
		{
			url: '/favicons/web-app-manifest-192x192.png',
			sizes: '192x192',
		},
		{
			url: '/favicons/web-app-manifest-512x512.png',
			sizes: '512x512',
		},
		{
			url: '/favicons/favicon-96x96.png',
			sizes: '96x96',
		},
		{
			url: '/favicons/favicon-32x32.png',
			sizes: '32x32',
		},
	],
	apple: '/favicons/apple-touch-icon.png',
};
