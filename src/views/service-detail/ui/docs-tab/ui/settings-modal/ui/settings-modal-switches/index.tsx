'use client';

import { Group, Switch } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import type { ReadmeSettingsFormValuesType } from '@/views/service-detail/ui/docs-tab/hooks/use-readme-settings-form';

type SettingsModalSwitchesProps = {
	form: UseFormReturnType<ReadmeSettingsFormValuesType>;
};

export const SettingsModalSwitches: FC<SettingsModalSwitchesProps> = ({
	form,
}) => {
	return (
		<Group gap='lg' align='flex-start'>
			<Switch
				label={README_DOCS_LABELS.enabled}
				{...form.getInputProps('enabled', { type: 'checkbox' })}
			/>
			<Switch
				label={README_DOCS_LABELS.reviewRequired}
				description={README_DOCS_LABELS.reviewRequiredHint}
				{...form.getInputProps('reviewRequired', {
					type: 'checkbox',
				})}
			/>
			{!form.values.reviewRequired && (
				<Switch
					label={README_DOCS_LABELS.autoCommitNoReview}
					description={README_DOCS_LABELS.autoCommitHint}
					{...form.getInputProps('autoCommit', {
						type: 'checkbox',
					})}
				/>
			)}
			<Switch
				label={README_DOCS_LABELS.skipCi}
				{...form.getInputProps('skipCi', { type: 'checkbox' })}
			/>
		</Group>
	);
};
