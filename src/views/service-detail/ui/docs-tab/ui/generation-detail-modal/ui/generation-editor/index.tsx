'use client';

import { Button, Group, Textarea } from '@mantine/core';
import type { FC } from 'react';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import css from '../../index.module.css';

type GenerationEditorProps = {
	value: string;
	onChange: (value: string) => void;
	onCancel: () => void;
	onSave: () => void;
	isSaving: boolean;
};

export const GenerationEditor: FC<GenerationEditorProps> = ({
	value,
	onChange,
	onCancel,
	onSave,
	isSaving,
}) => {
	return (
		<div className={css.editor}>
			<Textarea
				value={value}
				onChange={(event) => onChange(event.currentTarget.value)}
				minRows={18}
				autosize
				maxRows={30}
				label={README_DOCS_LABELS.contentTab}
				styles={{ input: { fontFamily: 'monospace' } }}
			/>
			<Group justify='flex-end'>
				<Button variant='default' onClick={onCancel}>
					{README_DOCS_LABELS.cancelEdit}
				</Button>
				<Button loading={isSaving} onClick={onSave}>
					{README_DOCS_LABELS.saveContent}
				</Button>
			</Group>
		</div>
	);
};
