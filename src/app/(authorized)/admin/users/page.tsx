import { usersServerRepository } from '@/shared/api/users/repository.server';
import { AdminUsersView } from '@/views/admin-users';

type AdminUsersPageProps = {
	searchParams: Promise<{ q?: string }>;
};

const AdminUsersPage = async ({ searchParams }: AdminUsersPageProps) => {
	const params = await searchParams;
	const users = await usersServerRepository.list({ search: params.q });

	return <AdminUsersView users={users} />;
};

export default AdminUsersPage;
