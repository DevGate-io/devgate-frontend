'use client';

import { useId } from 'react';
import { ACTIVITY_PANEL_LABELS } from '@/widgets/activity-panel/constants';
import { ActivitySection } from '@/widgets/activity-panel/ui/activity-section';
import { NotificationsSection } from '@/widgets/activity-panel/ui/notifications-section';
import { TeamSection } from '@/widgets/activity-panel/ui/team-section';
import css from './index.module.css';

// Rendered inside `AppShell.Aside` (already an <aside>), so the root is a
// labelled <section> to avoid a nested complementary landmark.
export const ActivityPanel = () => {
	const titleId = useId();

	return (
		<section className={css.root} aria-labelledby={titleId}>
			<h2 id={titleId} className={css.title}>
				{ACTIVITY_PANEL_LABELS.root}
			</h2>

			<NotificationsSection />
			<ActivitySection />
			<TeamSection />
		</section>
	);
};
