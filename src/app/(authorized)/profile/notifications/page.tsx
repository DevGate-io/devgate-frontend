import { getSubscriptions } from '@/shared/api/notifications/get-subscriptions.server';
import { NotificationSettingsView } from '@/views/notification-settings';

const ProfileNotificationsPage = async () => {
	const subscriptions = await getSubscriptions();

	return <NotificationSettingsView subscriptions={subscriptions} />;
};

export default ProfileNotificationsPage;
