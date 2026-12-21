import { redirect } from 'next/navigation';
import { Role, type User } from '@/entities/user';
import { getCurrentUser } from '@/shared/api/auth/get-current-user.server';
import { getOrganizations } from '@/shared/api/organizations/get-organizations.server';
import { pageConfig } from '@/shared/config/page.config';
import { OrganizationSetupView } from '@/views/organization-setup';

const SetupOrganizationPage = async () => {
	let user: User;

	try {
		user = await getCurrentUser();
	} catch (error) {
		console.error(error);
		redirect(pageConfig.auth.login);
	}

	if (user.role !== Role.ADMIN) {
		redirect(pageConfig.base);
	}

	const organizations = await getOrganizations();

	if (organizations.length > 0) {
		redirect(pageConfig.base);
	}

	return <OrganizationSetupView />;
};

export default SetupOrganizationPage;
