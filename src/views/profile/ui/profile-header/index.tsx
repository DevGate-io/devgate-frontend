import { Badge } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import type { User } from '@/entities/user';
import { getUserInitials } from '@/shared/lib/get-user-initials';
import { PROFILE_LABELS, ROLE_LABEL } from '@/views/profile/constants';
import { LogoutButton } from '@/views/profile/ui/logout-button';
import { MetaItem } from '@/views/profile/ui/profile-header/ui/meta-item';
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
	user: User;
};

export const ProfileHeader: FC<ProfileHeaderProps> = ({ user }) => {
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

			<div className={css.actions}>
				<LogoutButton />
			</div>
		</header>
	);
};
