import type { FC } from 'react';
import { getToneStyle } from '@/widgets/activity-panel/lib/get-tone-style';
import type { ActivityToneType } from '@/widgets/activity-panel/types';
import css from './index.module.css';

type TimelineItemProps = {
	text: string;
	occurredAt: string;
	occurredAtLabel: string;
	tone: ActivityToneType;
};

export const TimelineItem: FC<TimelineItemProps> = ({
	text,
	occurredAt,
	occurredAtLabel,
	tone,
}) => {
	return (
		<article className={css.root} style={getToneStyle(tone)}>
			<span className={css.dot} aria-hidden='true' />
			<div className={css.body}>
				<p className={css.text}>{text}</p>
				<time className={css.time} dateTime={occurredAt}>
					{occurredAtLabel}
				</time>
			</div>
		</article>
	);
};
