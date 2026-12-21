'use client';

import { Button } from '@mantine/core';
import Link from 'next/link';
import { pageConfig } from '@/shared/config/page.config';
import { PROFILE_LABELS } from '@/views/profile/constants';

export const NotificationsLink = () => {
	return (
		<Button
			component={Link}
			href={pageConfig.settings.notifications}
			variant='light'
			color='lavender'
		>
			{PROFILE_LABELS.notificationsLink}
		</Button>
	);
};
