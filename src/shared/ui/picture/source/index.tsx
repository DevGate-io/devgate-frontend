import type { MEDIA_QUERIES } from '@/shared/config/media-queries';
import type { RetinaImageProps } from '@/shared/types/picture.types';
import { buildSrcSet } from '../lib';

type SourceProps = {
	source: RetinaImageProps;
	mediaQuery?: typeof MEDIA_QUERIES.tablet | typeof MEDIA_QUERIES.mobile;
};

export const Source = ({ source, mediaQuery }: SourceProps) => {
	if (!source) return null;

	const type = source.x1.split('.').pop();

	return (
		<source
			srcSet={buildSrcSet(source)}
			media={mediaQuery}
			type={`image/${type}`}
		/>
	);
};
