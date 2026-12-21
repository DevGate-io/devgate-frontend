import { Avatar } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import { pageConfig } from '@/shared/config/page.config';
import type { ContactItemType } from '@/widgets/activity-panel/types';
import css from './index.module.css';

type ContactItemProps = {
	contact: ContactItemType;
};

export const ContactItem: FC<ContactItemProps> = ({ contact }) => {
	return (
		<article className={css.root}>
			<Avatar
				component='span'
				name={contact.name}
				color='initials'
				size='md'
				radius='xl'
				aria-hidden='true'
			/>
			<p className={css.text}>
				<Link
					className={css.name}
					href={pageConfig.users.user(contact.id)}
					prefetch={false}
				>
					{contact.name}
				</Link>
				<span className={css.teams}>{contact.teamNames}</span>
			</p>
		</article>
	);
};
