import { redirect } from 'next/navigation';
import { pageConfig } from '@/shared/config/page.config';

const SettingsPage = () => {
	redirect(pageConfig.settings.notifications);
};

export default SettingsPage;
