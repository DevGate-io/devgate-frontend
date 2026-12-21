import { redirect } from 'next/navigation';
import { Role, type User } from '@/entities/user';
import { getCurrentUser } from '@/shared/api/auth/get-current-user.server';
import { pageConfig } from '@/shared/config/page.config';
import { OrganizationCreateView } from '@/views/organization-create';

const NewOrganizationPage = async () => {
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

	return <OrganizationCreateView />;
};

export default NewOrganizationPage;
