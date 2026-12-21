import { notificationsServerRepository } from '@/shared/api/notifications/repository.server';
import { NotificationSettingsView } from '@/views/notification-settings';

const SettingsNotificationsPage = async () => {
	const subscriptions = await notificationsServerRepository.getSubscriptions();

	return <NotificationSettingsView subscriptions={subscriptions} />;
};

export default SettingsNotificationsPage;
