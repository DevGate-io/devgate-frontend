'use client';

import { formatRelativeTime } from '@/shared/lib/format-relative-time';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { EmptyState } from '@/shared/ui/empty-state';
import {
	ACTIVITIES,
	ACTIVITY_PANEL_LABELS,
	CONTACTS,
} from '@/widgets/activity-panel/constants';
import { useNotificationsFeed } from '@/widgets/activity-panel/hooks/use-notifications-feed';
import { formatNotificationText } from '@/widgets/activity-panel/lib/format-notification-text';
import { ContactItem } from '@/widgets/activity-panel/ui/contact-item';
import { EventItem } from '@/widgets/activity-panel/ui/event-item';
import css from './index.module.css';

const NOTIFICATIONS_ID = 'activity-panel-notifications';
const ACTIVITIES_ID = 'activity-panel-activities';
const CONTACTS_ID = 'activity-panel-contacts';

export const ActivityPanel = () => {
	const notificationsQuery = useNotificationsFeed();

	return (
		<aside className={css.root} aria-label={ACTIVITY_PANEL_LABELS.root}>
			<section className={css.section} aria-labelledby={NOTIFICATIONS_ID}>
				<h2 id={NOTIFICATIONS_ID} className={css.title}>
					{ACTIVITY_PANEL_LABELS.notifications}
				</h2>
				<ContentBuilder
					data={notificationsQuery.data}
					isLoading={notificationsQuery.isLoading}
					empty={
						<EmptyState
							variant='inline'
							title={ACTIVITY_PANEL_LABELS.notificationsEmpty}
						/>
					}
				>
					{(items) => (
						<ul className={css.list}>
							{items.map((notification) => (
								<li key={notification.id}>
									<EventItem
										text={formatNotificationText(notification)}
										occurredAt={notification.createdAt}
										occurredAtLabel={formatRelativeTime(notification.createdAt)}
										tone={notification.readAt ? 'sky' : 'lavender'}
									/>
								</li>
							))}
						</ul>
					)}
				</ContentBuilder>
			</section>

			<section className={css.section} aria-labelledby={ACTIVITIES_ID}>
				<h2 id={ACTIVITIES_ID} className={css.title}>
					{ACTIVITY_PANEL_LABELS.activities}
				</h2>
				<ul className={css.list}>
					{ACTIVITIES.map((activity) => (
						<li key={activity.id}>
							<EventItem
								text={activity.text}
								occurredAt={activity.occurredAt}
								occurredAtLabel={activity.occurredAtLabel}
								tone={activity.tone}
							/>
						</li>
					))}
				</ul>
			</section>

			<section className={css.section} aria-labelledby={CONTACTS_ID}>
				<h2 id={CONTACTS_ID} className={css.title}>
					{ACTIVITY_PANEL_LABELS.contacts}
				</h2>
				<ul className={css.list}>
					{CONTACTS.map((contact) => (
						<li key={contact.id}>
							<ContactItem
								name={contact.name}
								role={contact.role}
								initials={contact.initials}
								tone={contact.tone}
							/>
						</li>
					))}
				</ul>
			</section>
		</aside>
	);
};
