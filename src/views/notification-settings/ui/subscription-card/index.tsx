'use client';

import { Button, Modal, Switch, Text } from '@mantine/core';
import type { FC } from 'react';
import type { AuditAction } from '@/entities/audit-event';
import { AUDIT_ACTION_LABEL } from '@/entities/audit-event/labels';
import type { NotificationSubscriptionType } from '@/entities/notification';
import {
	CHANNEL_LABEL,
	NOTIFICATION_SETTINGS_LABELS,
} from '@/views/notification-settings/constants';
import { useSubscriptionCard } from '@/views/notification-settings/ui/subscription-card/hooks/use-subscription-card';
import css from './index.module.css';

type SubscriptionCardProps = {
	subscription: NotificationSubscriptionType;
};

export const SubscriptionCard: FC<SubscriptionCardProps> = ({
	subscription,
}) => {
	const { state, handlers } = useSubscriptionCard(subscription);

	const actionTypesLabel =
		subscription.actionTypes.length > 0
			? subscription.actionTypes
					.map((action) => AUDIT_ACTION_LABEL[action as AuditAction] ?? action)
					.join(', ')
			: NOTIFICATION_SETTINGS_LABELS.allEventsLabel;

	return (
		<article className={css.root}>
			<header className={css.head}>
				<div className={css.heading}>
					<h3 className={css.channel}>{CHANNEL_LABEL[subscription.channel]}</h3>
					<Text size='sm' c='dimmed' className={css.actionTypes}>
						{actionTypesLabel}
					</Text>
				</div>

				<Switch
					checked={subscription.enabled}
					onChange={handlers.handleToggleEnabled}
					disabled={state.isToggling}
					label={NOTIFICATION_SETTINGS_LABELS.enabledSwitchLabel}
					color='lavender'
				/>
			</header>

			<div className={css.footer}>
				<Button
					type='button'
					variant='light'
					color='danger'
					size='compact-sm'
					onClick={handlers.handleOpenDelete}
				>
					{NOTIFICATION_SETTINGS_LABELS.delete}
				</Button>
			</div>

			<Modal
				opened={state.isDeleteOpen}
				onClose={handlers.handleCloseDelete}
				title={NOTIFICATION_SETTINGS_LABELS.deleteTitle}
				radius='xl'
				size='sm'
			>
				<div className={css.modalBody}>
					<Text size='sm'>
						{NOTIFICATION_SETTINGS_LABELS.deleteConfirm}{' '}
						<strong>{CHANNEL_LABEL[subscription.channel]}</strong>?
					</Text>
					<Text size='sm' c='dimmed'>
						{NOTIFICATION_SETTINGS_LABELS.deleteConfirmDetail}
					</Text>
				</div>

				<div className={css.modalActions}>
					<Button
						type='button'
						variant='default'
						onClick={handlers.handleCloseDelete}
						radius='md'
						size='sm'
					>
						{NOTIFICATION_SETTINGS_LABELS.cancel}
					</Button>
					<Button
						type='button'
						color='danger'
						loading={state.isDeleting}
						onClick={handlers.handleDeleteConfirm}
						radius='md'
						size='sm'
					>
						{NOTIFICATION_SETTINGS_LABELS.delete}
					</Button>
				</div>
			</Modal>
		</article>
	);
};
