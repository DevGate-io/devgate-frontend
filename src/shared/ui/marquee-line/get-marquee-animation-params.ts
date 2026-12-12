import type { CSSProperties } from 'react';

type MarqueeAnimationParamsType = {
	leftPart: CSSProperties;
	rightPart: CSSProperties;
};

export const getMarqueeAnimationParams = (
	speed: number,
	reverse?: boolean,
): MarqueeAnimationParamsType => ({
	leftPart: {
		animationDuration: `${speed}s`,
		animationDelay: `-${speed}s`,
		animationDirection: reverse ? 'reverse' : 'normal',
	},
	rightPart: {
		animationDuration: `${speed}s`,
		animationDelay: `-${speed / 2}s`,
		animationDirection: reverse ? 'reverse' : 'normal',
	},
});
