import { notFound, redirect } from 'next/navigation';
import { Role, type TeamMemberUserType, type User } from '@/entities/user';
import { getCurrentUser } from '@/shared/api/auth/get-current-user.server';
import { getUserById } from '@/shared/api/users/get-user-by-id.server';
import { pageConfig } from '@/shared/config/page.config';
import { ProfileView } from '@/views/profile';
import { loadUserProfileData } from '@/views/profile/lib/load-user-profile-data';

type UserPageProps = {
	params: Promise<{ id: string }>;
};

const UserPage = async ({ params }: UserPageProps) => {
	const { id } = await params;

	let user: TeamMemberUserType | null;
	let viewer: User;

	try {
		[user, viewer] = await Promise.all([getUserById(id), getCurrentUser()]);
	} catch (error) {
		console.error(error);
		redirect(pageConfig.auth.login);
	}

	if (!user) {
		notFound();
	}

	const { teams, events } = await loadUserProfileData(user.id);

	return (
		<ProfileView
			user={user}
			teams={teams}
			events={events}
			isCurrentUser={viewer.id === user.id}
			canManage={viewer.role === Role.ADMIN && viewer.id !== user.id}
		/>
	);
};

export default UserPage;
