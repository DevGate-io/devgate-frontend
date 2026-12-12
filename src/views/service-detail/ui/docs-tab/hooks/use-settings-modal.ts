'use client';

import { IntegrationKind, type IntegrationType } from '@/entities/integration';
import type {
	ReadmeProviderType,
	ReadmeSettingsType,
	ReadmeTemplateType,
} from '@/entities/readme';
import {
	README_COMMIT_MODE_OPTIONS,
	README_TRIGGER_MODE_OPTIONS,
} from '@/views/service-detail/ui/docs-tab/constants';
import { useReadmeSettingsForm } from '@/views/service-detail/ui/docs-tab/hooks/use-readme-settings-form';
import {
	buildEntityOptions,
	getProviderModelOptions,
} from '@/views/service-detail/ui/docs-tab/lib/build-options';

type UseSettingsModalParams = {
	serviceId: string;
	settings: ReadmeSettingsType;
	templates: ReadmeTemplateType[];
	providers: ReadmeProviderType[];
	integrations: IntegrationType[];
	onClose: () => void;
};

export const useSettingsModal = ({
	serviceId,
	settings,
	templates,
	providers,
	integrations,
	onClose,
}: UseSettingsModalParams) => {
	const { form, isLoading, handleSubmit } = useReadmeSettingsForm({
		serviceId,
		settings,
		onSuccess: onClose,
	});

	const integrationOptions = integrations
		.filter((integration) => integration.kind === IntegrationKind.SCM)
		.map((integration) => ({
			value: integration.id,
			label: integration.name,
		}));
	const templateOptions = buildEntityOptions(templates);
	const providerOptions = buildEntityOptions(providers);
	const selectedProvider = providers.find(
		({ id }) => id === form.values.providerId,
	);
	const modelOptions = getProviderModelOptions(selectedProvider);

	const handleProviderChange = (providerId: string | null) => {
		form.setValues({ providerId, model: null });
	};

	return {
		form,
		isLoading,
		handleSubmit,
		integrationOptions,
		templateOptions,
		providerOptions,
		selectedProvider,
		modelOptions,
		triggerModeOptions: README_TRIGGER_MODE_OPTIONS,
		commitModeOptions: README_COMMIT_MODE_OPTIONS,
		handleProviderChange,
	};
};
