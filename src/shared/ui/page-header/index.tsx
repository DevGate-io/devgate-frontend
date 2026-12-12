'use client';

import { ActionIcon, Group } from '@mantine/core';
import { ArrowLeftIcon } from '@phosphor-icons/react';
import type { FC, ReactNode } from 'react';
import { usePageHeader } from './hooks/use-page-header';
import css from './index.module.css';

type PageHeaderProps = {
	title: string;
	description?: string;
	actions?: ReactNode;
	withBackButton?: boolean;
};

export const PageHeader: FC<PageHeaderProps> = ({
	title,
	description,
	actions,
	withBackButton = true,
}) => {
	const { handleBack } = usePageHeader();

	return (
		<header className={css.root}>
			<Group gap={20}>
				{withBackButton && (
					<ActionIcon variant='transparent' onClick={handleBack}>
						<ArrowLeftIcon />
					</ActionIcon>
				)}

				<div className={css.text}>
					<h1 className={css.title}>{title}</h1>
					{description && <p className={css.description}>{description}</p>}
				</div>
			</Group>
			{actions && <div className={css.actions}>{actions}</div>}
		</header>
	);
};
