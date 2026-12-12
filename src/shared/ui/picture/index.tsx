import clsx from 'clsx';
import type { ComponentProps, FC } from 'react';
import type { ImageProps } from '@/shared/types/picture.types';
import css from './index.module.css';
import { buildPictureSources, getFallbackSrc } from './lib';
import { Source } from './source';

export type PosterImageProps = {
	alt?: string;
	original: ImageProps;
	webp?: ImageProps;
};

type PictureProps = {
	poster: PosterImageProps;
	className?: string;
	imageProps?: ComponentProps<'img'>;
	loading?: 'lazy' | 'eager';
};

export const Picture: FC<PictureProps> = ({
	poster,
	className,
	imageProps,
	loading = 'lazy',
}) => {
	if (!poster) return null;

	const fallbackSrc = getFallbackSrc(poster.original);
	const sources = buildPictureSources(poster);

	return (
		<picture className={clsx(css.root, className)}>
			{sources.map(({ key, source, mediaQuery }) => (
				<Source key={key} source={source} mediaQuery={mediaQuery} />
			))}

			<img
				src={fallbackSrc}
				className={css.image}
				alt={poster.alt ?? 'img'}
				loading={loading}
				{...imageProps}
			/>
		</picture>
	);
};
