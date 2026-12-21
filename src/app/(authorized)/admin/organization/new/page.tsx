import { redirect } from 'next/navigation';
import { Role, type User } from '@/entities/user';
import { authServerRepository } from '@/shared/api/auth/repository.server';
import { pageConfig } from '@/shared/config/page.config';
import { OrganizationCreateView } from '@/views/organization-create';

const NewOrganizationPage = async () => {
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

	return <OrganizationCreateView />;
};

export default NewOrganizationPage;
