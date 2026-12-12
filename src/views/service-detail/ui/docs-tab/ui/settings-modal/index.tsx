'use client';

import { Button, Group, Modal } from '@mantine/core';
import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import type {
	ReadmeProviderType,
	ReadmeSettingsType,
	ReadmeTemplateType,
} from '@/entities/readme';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import { useSettingsModal } from '@/views/service-detail/ui/docs-tab/hooks/use-settings-modal';
import css from './index.module.css';
import { SettingsModalFields } from './ui/settings-modal-fields';
import { SettingsModalSwitches } from './ui/settings-modal-switches';

type SettingsModalProps = {
	opened: boolean;
	serviceId: string;
	settings: ReadmeSettingsType;
	templates: ReadmeTemplateType[];
	providers: ReadmeProviderType[];
	integrations: IntegrationType[];
	onClose: () => void;
};

export const SettingsModal: FC<SettingsModalProps> = ({
	opened,
	serviceId,
	settings,
	templates,
	providers,
	integrations,
	onClose,
}) => {
	const {
		form,
		isLoading,
		handleSubmit,
		integrationOptions,
		templateOptions,
		providerOptions,
		selectedProvider,
		modelOptions,
		triggerModeOptions,
		commitModeOptions,
		handleProviderChange,
	} = useSettingsModal({
		serviceId,
		settings,
		templates,
		providers,
		integrations,
		onClose,
	});

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={README_DOCS_LABELS.settingsTitle}
			size='lg'
		>
			<form className={css.form} onSubmit={handleSubmit}>
				<SettingsModalFields
					form={form}
					integrationOptions={integrationOptions}
					templateOptions={templateOptions}
					providerOptions={providerOptions}
					modelOptions={modelOptions}
					selectedProviderModel={selectedProvider?.model ?? null}
					modelDisabled={!selectedProvider}
					triggerModeOptions={triggerModeOptions}
					commitModeOptions={commitModeOptions}
					onProviderChange={handleProviderChange}
				/>

				<SettingsModalSwitches form={form} />

				<Group justify='flex-end'>
					<Button variant='default' onClick={onClose} type='button'>
						{README_DOCS_LABELS.cancel}
					</Button>
					<Button type='submit' loading={isLoading}>
						{README_DOCS_LABELS.save}
					</Button>
				</Group>
			</form>
		</Modal>
	);
};
