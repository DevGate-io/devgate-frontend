import { redirect } from 'next/navigation';
import type { User } from '@/entities/user';
import { authServerRepository } from '@/shared/api/auth/repository.server';
import { pageConfig } from '@/shared/config/page.config';
import { ProfileView } from '@/views/profile';
import { loadUserProfileData } from '@/views/profile/lib/load-user-profile-data';

const ProfilePage = async () => {
	let user: User;

	try {
		user = await authServerRepository.getCurrentUser();
	} catch (error) {
		console.error(error);
		redirect(pageConfig.auth.login);
	}

	const { teams, events } = await loadUserProfileData(user.id);

	return (
		<ProfileView
			user={user}
			teams={teams}
			events={events}
			isCurrentUser={true}
			canManage={false}
		/>
	);
};

export default ProfilePage;
