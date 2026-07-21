import { Badge } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import type { TeamMemberUserType } from '@/entities/user';
import { ROLE_LABEL } from '@/features/user-management/constants';
import { getUserInitials } from '@/shared/lib/get-user-initials';
import { PROFILE_LABELS } from '@/views/profile/constants';
import { LogoutButton } from '@/views/profile/ui/logout-button';
import { AdminActions } from '@/views/profile/ui/profile-header/ui/admin-actions';
import { MetaItem } from '@/views/profile/ui/profile-header/ui/meta-item';
import { NotificationsLink } from '@/views/profile/ui/profile-header/ui/notifications-link';
import css from './index.module.css';

const FORMATTER = new Intl.DateTimeFormat('ru-RU', {
	day: 'numeric',
	month: 'long',
	year: 'numeric',
	hour: '2-digit',
	minute: '2-digit',
});

const formatLastLogin = (iso: string | undefined): string => {
	if (!iso) return PROFILE_LABELS.neverLoggedIn;
	return FORMATTER.format(new Date(iso));
};

type ProfileHeaderProps = {
	user: TeamMemberUserType;
	isCurrentUser: boolean;
	canManage: boolean;
};

export const ProfileHeader: FC<ProfileHeaderProps> = ({
	user,
	isCurrentUser,
	canManage,
}) => {
	return (
		<header className={css.root}>
			<div className={css.identity}>
				<span className={css.avatar} aria-hidden='true'>
					{getUserInitials(user)}
				</span>

				<div className={css.text}>
					<h1 className={css.name}>{user.fullName}</h1>
					<dl className={css.meta}>
						<MetaItem label={PROFILE_LABELS.emailLabel}>
							<Link href={`mailto:${user.email}`}>{user.email}</Link>
						</MetaItem>

						<MetaItem label={PROFILE_LABELS.roleLabel}>
							<Badge variant='light' color='lavender' radius='sm' size='sm'>
								{ROLE_LABEL[user.role]}
							</Badge>
						</MetaItem>

						<MetaItem label={PROFILE_LABELS.lastLoginLabel}>
							{user.lastLogin ? (
								<time dateTime={user.lastLogin}>
									{formatLastLogin(user.lastLogin)}
								</time>
							) : (
								<span className={css.muted}>
									{PROFILE_LABELS.neverLoggedIn}
								</span>
							)}
						</MetaItem>
					</dl>
				</div>
			</div>

			{(canManage || isCurrentUser) && (
				<div className={css.actions}>
					{canManage && <AdminActions user={user} />}
					{isCurrentUser && <NotificationsLink />}
					{isCurrentUser && <LogoutButton />}
				</div>
			)}
		</header>
	);
};
