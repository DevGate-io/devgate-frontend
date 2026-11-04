'use client';

import {
	Button,
	Group,
	Modal,
	Switch,
	Textarea,
	TextInput,
} from '@mantine/core';
import type { FC } from 'react';
import type { ReadmeTemplateType } from '@/entities/readme';
import { ADMIN_README_LABELS } from '@/views/admin-readme/constants';
import {
	type ReadmeTemplateFormSubmitType,
	useReadmeTemplateForm,
} from '@/views/admin-readme/hooks/use-readme-template-form';
import css from './index.module.css';

type TemplateFormModalProps = {
	opened: boolean;
	template?: ReadmeTemplateType;
	loading: boolean;
	onClose: () => void;
	onSubmit: (dto: ReadmeTemplateFormSubmitType) => Promise<void>;
};

export const TemplateFormModal: FC<TemplateFormModalProps> = ({
	opened,
	template,
	loading,
	onClose,
	onSubmit,
}) => {
	const { form, handleSubmit } = useReadmeTemplateForm({ template, onSubmit });

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={
				template
					? ADMIN_README_LABELS.templateForm.editTitle
					: ADMIN_README_LABELS.templateForm.createTitle
			}
			size='xl'
		>
			<form className={css.form} onSubmit={handleSubmit}>
				<TextInput
					label={ADMIN_README_LABELS.templateForm.name}
					{...form.getInputProps('name')}
				/>
				<TextInput
					label={ADMIN_README_LABELS.templateForm.description}
					{...form.getInputProps('description')}
				/>
				<TextInput
					label={ADMIN_README_LABELS.templateForm.sections}
					description='Через запятую'
					{...form.getInputProps('requiredSections')}
				/>
				<TextInput
					label={ADMIN_README_LABELS.templateForm.language}
					{...form.getInputProps('language')}
				/>
				<Textarea
					label={ADMIN_README_LABELS.templateForm.content}
					autosize
					minRows={12}
					maxRows={22}
					{...form.getInputProps('content')}
				/>
				<Group gap='lg'>
					<Switch
						label={ADMIN_README_LABELS.templateForm.default}
						{...form.getInputProps('isDefault', { type: 'checkbox' })}
					/>
					{template && (
						<Switch
							label={ADMIN_README_LABELS.templateForm.active}
							{...form.getInputProps('isActive', { type: 'checkbox' })}
						/>
					)}
				</Group>
				<Group justify='flex-end'>
					<Button variant='default' type='button' onClick={onClose}>
						{ADMIN_README_LABELS.common.cancel}
					</Button>
					<Button type='submit' loading={loading}>
						{template
							? ADMIN_README_LABELS.common.save
							: ADMIN_README_LABELS.common.create}
					</Button>
				</Group>
			</form>
		</Modal>
	);
};
