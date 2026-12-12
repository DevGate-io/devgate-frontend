export type VideoSourceType = {
	src: string;
	type: 'video/mp4' | 'video/webm';
};

type GetVideoSourcesParams = {
	mp4: string;
	webm?: string;
	isSafari?: boolean;
};

export const getVideoSources = ({
	mp4,
	webm,
	isSafari,
}: GetVideoSourcesParams): VideoSourceType[] => {
	const mp4Source: VideoSourceType = { src: mp4, type: 'video/mp4' };
	const webmSource: VideoSourceType | null = webm
		? { src: webm, type: 'video/webm' }
		: null;
	const sources = isSafari ? [mp4Source, webmSource] : [webmSource, mp4Source];

	return sources.filter((source): source is VideoSourceType => source !== null);
};
