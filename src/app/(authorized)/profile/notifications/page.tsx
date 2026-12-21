import { redirect } from 'next/navigation';
import { pageConfig } from '@/shared/config/page.config';

const ProfileNotificationsPage = () => {
	redirect(pageConfig.settings.notifications);
};

export default ProfileNotificationsPage;
