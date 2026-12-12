'use client';

import { Button, Modal, Select, Textarea, TextInput } from '@mantine/core';
import type { FC } from 'react';
import {
	ADMIN_INTEGRATIONS_MODAL_LABELS,
	KIND_OPTIONS,
	STATUS_OPTIONS,
} from '@/views/admin-integrations/constants';
import {
	type IntegrationFormValuesType,
	useIntegrationFormModal,
} from '@/views/admin-integrations/hooks/use-integration-form-modal';
import css from './index.module.css';

type IntegrationFormModalProps = {
	opened: boolean;
	onClose: () => void;
	onSubmit: (values: IntegrationFormValuesType) => void;
	loading?: boolean;
	mode: 'create' | 'edit';
	initialValues?: Partial<IntegrationFormValuesType>;
};

export const IntegrationFormModal: FC<IntegrationFormModalProps> = ({
	opened,
	onClose,
	onSubmit,
	loading,
	mode,
	initialValues,
}) => {
	const { form, handleSubmit, title, submitLabel } = useIntegrationFormModal({
		opened,
		mode,
		initialValues,
		onSubmit,
	});

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={title}
			radius='xl'
			size='md'
		>
			<form onSubmit={handleSubmit}>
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
