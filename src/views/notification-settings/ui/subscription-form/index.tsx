'use client';

import { Badge, Button, MultiSelect, Select, TextInput } from '@mantine/core';
import type { FC } from 'react';
import { AuditAction } from '@/entities/audit-event';
import { AUDIT_ACTION_LABEL } from '@/entities/audit-event/labels';
import { NotificationChannel } from '@/entities/notification';
import {
	CHANNEL_OPTIONS,
	NOTIFICATION_SETTINGS_LABELS,
} from '@/views/notification-settings/constants';
import { useCreateSubscriptionForm } from '@/views/notification-settings/hooks/use-create-subscription-form';
import css from './index.module.css';

const ACTION_TYPE_OPTIONS = Object.values(AuditAction).map((action) => ({
	value: action,
	label: AUDIT_ACTION_LABEL[action],
}));

export const SubscriptionForm: FC = () => {
	const { form, channel, handlers, state } = useCreateSubscriptionForm();

	return (
		<form className={css.root} onSubmit={form.onSubmit(handlers.handleSubmit)}>
			<h3 className={css.title}>{NOTIFICATION_SETTINGS_LABELS.formTitle}</h3>

			<Select
				{...form.getInputProps('channel')}
				value={channel}
				onChange={handlers.handleChannelChange}
				label={NOTIFICATION_SETTINGS_LABELS.channelLabel}
				placeholder={NOTIFICATION_SETTINGS_LABELS.channelPlaceholder}
				description={NOTIFICATION_SETTINGS_LABELS.channelComingSoonDescription}
				data={CHANNEL_OPTIONS}
				renderOption={({ option }) => (
					<span className={css.option}>
						<span>{option.label}</span>
						{option.disabled && (
							<Badge variant='light' color='gray' size='xs' radius='sm'>
								{NOTIFICATION_SETTINGS_LABELS.channelComingSoon}
							</Badge>
						)}
					</span>
				)}
				allowDeselect={false}
				required
			/>

			<MultiSelect
				{...form.getInputProps('actionTypes')}
				label={NOTIFICATION_SETTINGS_LABELS.actionTypesLabel}
				placeholder={NOTIFICATION_SETTINGS_LABELS.actionTypesPlaceholder}
				data={ACTION_TYPE_OPTIONS}
				searchable
				clearable
			/>

			{channel === NotificationChannel.WEBHOOK && (
				<>
					<TextInput
						{...form.getInputProps('webhookUrl')}
						label={NOTIFICATION_SETTINGS_LABELS.webhookUrlLabel}
						placeholder={NOTIFICATION_SETTINGS_LABELS.webhookUrlPlaceholder}
						type='url'
						required
					/>
					<TextInput
						{...form.getInputProps('webhookSecret')}
						label={NOTIFICATION_SETTINGS_LABELS.webhookSecretLabel}
						placeholder={NOTIFICATION_SETTINGS_LABELS.webhookSecretPlaceholder}
					/>
				</>
			)}

			{channel === NotificationChannel.TELEGRAM && (
				<TextInput
					{...form.getInputProps('telegramChatId')}
					label={NOTIFICATION_SETTINGS_LABELS.telegramChatIdLabel}
					placeholder={NOTIFICATION_SETTINGS_LABELS.telegramChatIdPlaceholder}
					description={NOTIFICATION_SETTINGS_LABELS.telegramChatIdDescription}
					required
				/>
			)}

			<Button type='submit' loading={state.isLoading} className={css.submit}>
				{NOTIFICATION_SETTINGS_LABELS.submit}
			</Button>
		</form>
	);
};
