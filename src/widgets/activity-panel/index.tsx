'use client';

import { useId } from 'react';
import {
	ACTIVITIES,
	ACTIVITY_PANEL_LABELS,
	CONTACTS,
} from '@/widgets/activity-panel/constants';
import { ContactItem } from '@/widgets/activity-panel/ui/contact-item';
import { NotificationsSection } from '@/widgets/activity-panel/ui/notifications-section';
import { PanelSection } from '@/widgets/activity-panel/ui/panel-section';
import { TimelineItem } from '@/widgets/activity-panel/ui/timeline-item';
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

			<PanelSection title={ACTIVITY_PANEL_LABELS.activities}>
				{/* TODO(mock-data): no per-user audit feed endpoint yet — replace ACTIVITIES with real audit events */}
				<ol className={css.list}>
					{ACTIVITIES.map((activity) => (
						<li key={activity.id}>
							<TimelineItem
								text={activity.text}
								occurredAt={activity.occurredAt}
								occurredAtLabel={activity.occurredAtLabel}
								tone={activity.tone}
							/>
						</li>
					))}
				</ol>
			</PanelSection>

			<PanelSection title={ACTIVITY_PANEL_LABELS.contacts}>
				{/* TODO(mock-data): no org members/presence API yet — CONTACTS and isOnline are static */}
				<ul className={css.list}>
					{CONTACTS.map((contact) => (
						<li key={contact.id}>
							<ContactItem
								name={contact.name}
								role={contact.role}
								initials={contact.initials}
								tone={contact.tone}
								isOnline={contact.isOnline}
							/>
						</li>
					))}
				</ul>
			</PanelSection>
		</section>
	);
};
