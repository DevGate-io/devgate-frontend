import type { FC } from 'react';
import type { NotificationSubscriptionType } from '@/entities/notification';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { PageHeader } from '@/shared/ui/page-header';
import { NOTIFICATION_SETTINGS_LABELS } from '@/views/notification-settings/constants';
import { SubscriptionCard } from '@/views/notification-settings/ui/subscription-card';
import { SubscriptionForm } from '@/views/notification-settings/ui/subscription-form';
import css from './index.module.css';

type NotificationSettingsViewProps = {
	subscriptions: NotificationSubscriptionType[];
};

export const NotificationSettingsView: FC<NotificationSettingsViewProps> = ({
	subscriptions,
}) => {
	return (
		<div className={css.root}>
			<PageHeader
				description={NOTIFICATION_SETTINGS_LABELS.description}
				title={NOTIFICATION_SETTINGS_LABELS.title}
				withBackButton={false}
			/>

			<section className={css.section}>
				<h2 className={css.sectionTitle}>
					{NOTIFICATION_SETTINGS_LABELS.listTitle}
				</h2>

				<ContentBuilder
					data={subscriptions}
					emptyState={{
						title: NOTIFICATION_SETTINGS_LABELS.emptyTitle,
						description: NOTIFICATION_SETTINGS_LABELS.emptyDescription,
					}}
				>
					{(items) => (
						<ul className={css.list}>
							{items.map((subscription) => (
								<li key={subscription.id}>
									<SubscriptionCard subscription={subscription} />
								</li>
							))}
						</ul>
					)}
				</ContentBuilder>
			</section>

			<SubscriptionForm />
		</div>
	);
};
