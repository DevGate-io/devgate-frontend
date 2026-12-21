'use client';

import { GearIcon } from '@phosphor-icons/react';
import type { FC } from 'react';
import { pageConfig } from '@/shared/config/page.config';
import { HEADER_LABELS } from '@/widgets/header/constants';
import { useSettingsLink } from '@/widgets/header/hooks/use-settings-link';
import { IconButton } from '@/widgets/header/ui/icon-button';

export const SettingsLink: FC = () => {
	const { isCurrent } = useSettingsLink();

	return (
		<IconButton
			ariaLabel={HEADER_LABELS.settings}
			current={isCurrent}
			href={pageConfig.settings.home}
		>
			<GearIcon size={20} weight='light' aria-hidden />
		</IconButton>
	);
};
