'use client';

import type {
	ReadmeProviderSummaryType,
	ReadmeProviderType,
	ReadmeTemplateType,
} from '@/entities/readme';
import { useReadmeGenerate } from '@/views/service-detail/ui/docs-tab/hooks/use-readme-generate';
import {
	buildEntityOptions,
	getProviderModelOptions,
} from '@/views/service-detail/ui/docs-tab/lib/build-options';

type UseGenerateModalParams = {
	serviceId: string;
	serviceProvider: ReadmeProviderSummaryType | null;
	serviceModel: string | null;
	templates: ReadmeTemplateType[];
	providers: ReadmeProviderType[];
	onClose: () => void;
};

export const useGenerateModal = ({
	serviceId,
	serviceProvider,
	serviceModel,
	templates,
	providers,
	onClose,
}: UseGenerateModalParams) => {
	const { form, isLoading, handleSubmit } = useReadmeGenerate({
		serviceId,
		onSuccess: onClose,
	});

	const templateOptions = buildEntityOptions(templates);
	const providerOptions = buildEntityOptions(providers);
	const selectedProvider = form.values.providerId
		? providers.find(({ id }) => id === form.values.providerId)
		: (serviceProvider ?? providers.find(({ isDefault }) => isDefault));
	const modelOptions = getProviderModelOptions(selectedProvider);
	const inheritedModel =
		selectedProvider?.id === serviceProvider?.id ? serviceModel : null;

	const handleProviderChange = (providerId: string | null) => {
		form.setValues({ providerId, model: null });
	};

	return {
		form,
		isLoading,
		handleSubmit,
		templateOptions,
		providerOptions,
		selectedProvider,
		modelOptions,
		inheritedModel,
		handleProviderChange,
	};
};
