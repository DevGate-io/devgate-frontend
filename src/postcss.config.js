const path = require('node:path');

module.exports = {
	plugins: {
		'postcss-import': {
			path: [path.resolve(__dirname, 'shared/styles')],
		},
		'@csstools/postcss-light-dark-function': {},
		'postcss-mixins': {
			mixinsDir: path.resolve(__dirname, 'shared/styles/mixins'),
		},
		'postcss-simple-vars': {
			variables: {
				'mobile-min': '375px',
				mobile: '767px',

				'tablet-min': '768px',
				tablet: '1023px',

				'desktop-min': '1024px',
				desktop: '1439px',

				'big-screen': '1440px',
			},
		},
		'postcss-nested': {},
		autoprefixer: {},
	},
};
