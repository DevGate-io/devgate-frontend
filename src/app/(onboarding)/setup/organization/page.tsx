import { redirect } from 'next/navigation';
import { Role, type User } from '@/entities/user';
import { authServerRepository } from '@/shared/api/auth/repository.server';
import { organizationsServerRepository } from '@/shared/api/organizations/repository.server';
import { pageConfig } from '@/shared/config/page.config';
import { OrganizationSetupView } from '@/views/organization-setup';

const SetupOrganizationPage = async () => {
	let user: User;

	try {
		user = await authServerRepository.getCurrentUser();
	} catch (error) {
		console.error(error);
		redirect(pageConfig.auth.login);
	}

	if (user.role !== Role.ADMIN) {
		redirect(pageConfig.base);
	}

	const organizations = await organizationsServerRepository.list();

	if (organizations.length > 0) {
		redirect(pageConfig.base);
	}

	return <OrganizationSetupView />;
};

export default SetupOrganizationPage;
