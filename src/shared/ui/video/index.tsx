import type { ComponentProps } from 'react';
import { VIDEO_LABELS } from './constants';
import { getVideoSources } from './get-video-sources';

type VideoProps = ComponentProps<'video'> & {
	mp4: string;
	webm?: string;
	isSafari?: boolean;
};

export const Video = ({ webm, mp4, isSafari, ...props }: VideoProps) => {
	const sources = getVideoSources({ mp4, webm, isSafari });

	return (
		<video {...props}>
			{sources.map(({ src, type }) => (
				<source key={src} src={src} type={type} />
			))}
			{VIDEO_LABELS.unsupported}
		</video>
	);
};
