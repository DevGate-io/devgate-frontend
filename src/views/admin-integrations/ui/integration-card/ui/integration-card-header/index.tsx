import { Badge } from '@mantine/core';
import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import {
	STATUS_COLOR,
	STATUS_LABEL,
} from '@/views/admin-integrations/constants';
import css from '../../index.module.css';

type IntegrationCardHeaderProps = {
	integration: IntegrationType;
};

export const IntegrationCardHeader: FC<IntegrationCardHeaderProps> = ({
	integration,
}) => {
	return (
		<header className={css.head}>
			<div className={css.heading}>
				<h2 className={css.name}>{integration.name}</h2>
				<span className={css.provider}>{integration.provider}</span>
			</div>
			<Badge
				variant='light'
				color={STATUS_COLOR[integration.status]}
				radius='sm'
				size='sm'
			>
				{STATUS_LABEL[integration.status]}
			</Badge>
		</header>
	);
};
