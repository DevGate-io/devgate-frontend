'use client';

import { useForm } from '@mantine/form';
import type { ReadmeProviderKind, ReadmeProviderType } from '@/entities/readme';
import { SETTINGS_LLM_LABELS } from '@/views/settings-llm/constants';

export type ReadmeProviderFormValuesType = {
	name: string;
	kind: ReadmeProviderKind;
	baseUrl: string;
	model: string;
	apiKey: string;
	isDefault: boolean;
	isActive: boolean;
	clearApiKey: boolean;
};

export type ReadmeProviderFormSubmitType = {
	name: string;
	kind: ReadmeProviderKind;
	baseUrl: string;
	model: string;
	apiKey: string | null;
	isDefault: boolean;
	isActive: boolean;
	clearApiKey: boolean;
};

type UseReadmeProviderFormParams = {
	provider?: ReadmeProviderType;
	onSubmit: (dto: ReadmeProviderFormSubmitType) => Promise<void>;
};

export const useReadmeProviderForm = ({
	provider,
	onSubmit,
}: UseReadmeProviderFormParams) => {
	const form = useForm<ReadmeProviderFormValuesType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		initialValues: {
			name: provider?.name ?? '',
			kind: provider?.kind ?? 'ollama',
			baseUrl: provider?.baseUrl ?? 'http://localhost:11434',
			model: provider?.model ?? 'qwen2.5-coder:7b-instruct-q4_K_M',
			apiKey: '',
			isDefault: provider?.isDefault ?? false,
			isActive: provider?.isActive ?? true,
			clearApiKey: false,
		},
		validate: {
			name: (value) =>
				value.trim().length === 0
					? SETTINGS_LLM_LABELS.providerForm.nameRequired
					: null,
			baseUrl: (value) =>
				value.trim().length === 0
					? SETTINGS_LLM_LABELS.providerForm.baseUrlRequired
					: null,
			model: (value) =>
				value.trim().length === 0
					? SETTINGS_LLM_LABELS.providerForm.modelRequired
					: null,
		},
	});

	return {
		form,
		handleSubmit: form.onSubmit(async (values) => {
			await onSubmit({
				name: values.name.trim(),
				kind: values.kind,
				baseUrl: values.baseUrl.trim(),
				model: values.model.trim(),
				apiKey: values.apiKey.trim() || null,
				isDefault: values.isDefault,
				isActive: values.isActive,
				clearApiKey: values.clearApiKey,
			});
		}),
	};
};
