'use client';

import { Button, Modal, Select, Textarea, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import type { FC } from 'react';
import { IntegrationKind, IntegrationStatus } from '@/entities/integration';
import {
	ADMIN_INTEGRATIONS_MODAL_LABELS,
	KIND_OPTIONS,
	STATUS_OPTIONS,
} from '@/views/admin-integrations/constants';
import css from './index.module.css';

type IntegrationFormValues = {
	name: string;
	provider: string;
	kind: IntegrationKind;
	status: IntegrationStatus;
	description: string;
	configUrl: string;
	docsUrl: string;
};

type IntegrationFormModalProps = {
	opened: boolean;
	onClose: () => void;
	onSubmit: (values: IntegrationFormValues) => void;
	loading?: boolean;
	mode: 'create' | 'edit';
	initialValues?: Partial<IntegrationFormValues>;
};

export const IntegrationFormModal: FC<IntegrationFormModalProps> = ({
	opened,
	onClose,
	onSubmit,
	loading,
	mode,
	initialValues,
}) => {
	const form = useForm<IntegrationFormValues>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		initialValues: {
			name: initialValues?.name ?? '',
			provider: initialValues?.provider ?? '',
			kind: initialValues?.kind ?? IntegrationKind.SCM,
			status: initialValues?.status ?? IntegrationStatus.CONNECTED,
			description: initialValues?.description ?? '',
			configUrl: initialValues?.configUrl ?? '',
			docsUrl: initialValues?.docsUrl ?? '',
		},
		validate: {
			name: (value) =>
				value.trim().length > 0
					? null
					: ADMIN_INTEGRATIONS_MODAL_LABELS.name.required,
			provider: (value) =>
				value.trim().length > 0
					? null
					: ADMIN_INTEGRATIONS_MODAL_LABELS.provider.required,
			description: (value) =>
				value.trim().length > 0
					? null
					: ADMIN_INTEGRATIONS_MODAL_LABELS.description.required,
		},
	});

	const title =
		mode === 'create'
			? ADMIN_INTEGRATIONS_MODAL_LABELS.createTitle
			: ADMIN_INTEGRATIONS_MODAL_LABELS.editTitle;

	const submitLabel =
		mode === 'create'
			? ADMIN_INTEGRATIONS_MODAL_LABELS.create
			: ADMIN_INTEGRATIONS_MODAL_LABELS.save;

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={title}
			radius='xl'
			size='md'
		>
			<form
				onSubmit={form.onSubmit((values) => {
					onSubmit(values);
					form.reset();
				})}
			>
				<div className={css.fields}>
					<TextInput
						{...form.getInputProps('name')}
						label={ADMIN_INTEGRATIONS_MODAL_LABELS.name.field}
						radius='md'
						size='sm'
					/>

					<TextInput
						{...form.getInputProps('provider')}
						label={ADMIN_INTEGRATIONS_MODAL_LABELS.provider.field}
						radius='md'
						size='sm'
					/>

					<Select
						{...form.getInputProps('kind')}
						label={ADMIN_INTEGRATIONS_MODAL_LABELS.kind.field}
						data={KIND_OPTIONS}
						radius='md'
						size='sm'
						allowDeselect={false}
					/>

					<Select
						{...form.getInputProps('status')}
						label={ADMIN_INTEGRATIONS_MODAL_LABELS.status.field}
						data={STATUS_OPTIONS}
						radius='md'
						size='sm'
						allowDeselect={false}
					/>

					<Textarea
						{...form.getInputProps('description')}
						label={ADMIN_INTEGRATIONS_MODAL_LABELS.description.field}
						minRows={2}
						radius='md'
						size='sm'
					/>

					<TextInput
						{...form.getInputProps('configUrl')}
						label={ADMIN_INTEGRATIONS_MODAL_LABELS.configUrl.field}
						radius='md'
						size='sm'
					/>

					<TextInput
						{...form.getInputProps('docsUrl')}
						label={ADMIN_INTEGRATIONS_MODAL_LABELS.docsUrl.field}
						radius='md'
						size='sm'
					/>
				</div>

				<div className={css.actions}>
					<Button
						type='button'
						variant='default'
						onClick={onClose}
						radius='md'
						size='sm'
					>
						{ADMIN_INTEGRATIONS_MODAL_LABELS.cancel}
					</Button>
					<Button type='submit' loading={loading} radius='md' size='sm'>
						{submitLabel}
					</Button>
				</div>
			</form>
		</Modal>
	);
};
