import { MEDIA_QUERIES } from '@/shared/config/media-queries';
import type {
	ImageProps,
	RetinaImageProps,
} from '@/shared/types/picture.types';

type PictureSourceInput = {
	original: ImageProps;
	webp?: ImageProps;
};

export type PictureSourceType = {
	key: string;
	source: RetinaImageProps;
	mediaQuery?: typeof MEDIA_QUERIES.mobile | typeof MEDIA_QUERIES.tablet;
};

export const getFallbackSrc = (image: ImageProps): string | undefined =>
	image.desktop.x1 ||
	image.desktop.x2 ||
	image.mobile?.x1 ||
	image.mobile?.x2 ||
	image.tablet?.x1 ||
	image.tablet?.x2;

export const buildSrcSet = (source: RetinaImageProps): string =>
	source.x2 ? `${source.x1} 1x, ${source.x2} 2x` : source.x1;

const buildImageSources = (
	image: ImageProps | undefined,
	prefix: string,
): PictureSourceType[] => {
	if (!image) {
		return [];
	}

	const sources: PictureSourceType[] = [];

	if (image.mobile) {
		sources.push({
			key: `${prefix}-mobile`,
			source: image.mobile,
			mediaQuery: MEDIA_QUERIES.mobile,
		});
	}

	if (image.tablet) {
		sources.push({
			key: `${prefix}-tablet`,
			source: image.tablet,
			mediaQuery: MEDIA_QUERIES.tablet,
		});
	}

	sources.push({ key: `${prefix}-desktop`, source: image.desktop });

	return sources;
};

export const buildPictureSources = (
	poster: PictureSourceInput,
): PictureSourceType[] => [
	...buildImageSources(poster.webp, 'webp'),
	...buildImageSources(poster.original, 'original'),
];
