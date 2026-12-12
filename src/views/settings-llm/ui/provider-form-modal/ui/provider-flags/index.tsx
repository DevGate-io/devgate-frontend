import { Group, Switch } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import { SETTINGS_LLM_LABELS } from '@/views/settings-llm/constants';
import type { ReadmeProviderFormValuesType } from '@/views/settings-llm/hooks/use-readme-provider-form';

type ProviderFlagsProps = {
	form: UseFormReturnType<ReadmeProviderFormValuesType>;
	isEditMode: boolean;
};

export const ProviderFlags: FC<ProviderFlagsProps> = ({ form, isEditMode }) => {
	const labels = SETTINGS_LLM_LABELS.providerForm;

	return (
		<Group gap='lg'>
			<Switch
				label={labels.default}
				{...form.getInputProps('isDefault', { type: 'checkbox' })}
			/>
			{isEditMode && (
				<>
					<Switch
						label={labels.active}
						{...form.getInputProps('isActive', { type: 'checkbox' })}
					/>
					<Switch
						label={labels.clearApiKey}
						{...form.getInputProps('clearApiKey', {
							type: 'checkbox',
						})}
					/>
				</>
			)}
		</Group>
	);
};
