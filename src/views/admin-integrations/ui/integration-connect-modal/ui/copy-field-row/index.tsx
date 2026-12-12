import { ActionIcon, CopyButton, TextInput } from '@mantine/core';
import { IconCheck, IconCopy } from '@tabler/icons-react';
import type { FC } from 'react';
import { ADMIN_INTEGRATIONS_MODAL_LABELS } from '@/views/admin-integrations/constants';
import css from '../../index.module.css';

type CopyFieldRowProps = {
	label: string;
	value: string;
	mono?: boolean;
};

export const CopyFieldRow: FC<CopyFieldRowProps> = ({ label, value, mono }) => {
	return (
		<div className={css.copyRow}>
			<TextInput
				className={css.copyField}
				classNames={mono ? { input: css.mono } : undefined}
				label={label}
				value={value}
				readOnly
				radius='md'
				size='sm'
			/>
			<CopyButton value={value}>
				{({ copied, copy }) => (
					<ActionIcon
						variant='light'
						size='lg'
						radius='md'
						onClick={copy}
						aria-label={ADMIN_INTEGRATIONS_MODAL_LABELS.copyLabel}
					>
						{copied ? (
							<IconCheck aria-hidden='true' size={16} />
						) : (
							<IconCopy aria-hidden='true' size={16} />
						)}
					</ActionIcon>
				)}
			</CopyButton>
		</div>
	);
};
