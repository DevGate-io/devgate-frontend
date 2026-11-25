'use client';

import { GearIcon } from '@phosphor-icons/react';
import { usePathname } from 'next/navigation';
import type { FC } from 'react';
import { pageConfig } from '@/shared/config/page.config';
import { HEADER_LABELS } from '@/widgets/header/constants';
import { IconButton } from '@/widgets/header/ui/icon-button';

export const SettingsLink: FC = () => {
	const pathname = usePathname();
	const current =
		pathname === pageConfig.settings ||
		pathname.startsWith(`${pageConfig.settings}/`);

	return (
		<IconButton
			ariaLabel={HEADER_LABELS.settings}
			current={current}
			href={pageConfig.settings}
		>
			<GearIcon size={20} weight='light' aria-hidden />
		</IconButton>
	);
};
