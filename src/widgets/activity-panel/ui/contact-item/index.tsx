import { VisuallyHidden } from '@mantine/core';
import type { FC } from 'react';
import { ACTIVITY_PANEL_LABELS } from '@/widgets/activity-panel/constants';
import { getToneStyle } from '@/widgets/activity-panel/lib/get-tone-style';
import type { ActivityToneType } from '@/widgets/activity-panel/types';
import css from './index.module.css';

type ContactItemProps = {
	name: string;
	role: string;
	initials: string;
	tone: ActivityToneType;
	isOnline: boolean;
};

export const ContactItem: FC<ContactItemProps> = ({
	name,
	role,
	initials,
	tone,
	isOnline,
}) => {
	const presenceLabel = isOnline
		? ACTIVITY_PANEL_LABELS.online
		: ACTIVITY_PANEL_LABELS.offline;

	return (
		<article className={css.root}>
			<span
				className={css.avatar}
				data-online={isOnline}
				style={getToneStyle(tone)}
				aria-hidden='true'
			>
				{initials}
			</span>
			<p className={css.text}>
				<span className={css.name}>{name}</span>
				<span className={css.role}>{role}</span>
				<VisuallyHidden>{presenceLabel}</VisuallyHidden>
			</p>
		</article>
	);
};
