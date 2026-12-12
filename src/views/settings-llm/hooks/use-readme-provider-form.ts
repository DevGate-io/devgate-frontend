'use client';

import { useForm } from '@mantine/form';
import { useMutation } from 'react-query';
import type { ReadmeProviderKind, ReadmeProviderType } from '@/entities/readme';
import { discoverReadmeModels } from '@/shared/api/readme/discover-readme-models';
import { SETTINGS_LLM_LABELS } from '@/views/settings-llm/constants';

export type ReadmeProviderFormValuesType = {
	name: string;
	kind: ReadmeProviderKind;
	baseUrl: string;
	model: string;
	models: string[];
	apiKey: string;
	useCustomKeyHeader: boolean;
	apiKeyHeader: string;
	chatPath: string;
	isDefault: boolean;
	isActive: boolean;
	clearApiKey: boolean;
};

export type ReadmeProviderFormSubmitType = {
	name: string;
	kind: ReadmeProviderKind;
	baseUrl: string;
	model: string;
	models: string[];
	apiKey: string | null;
	apiKeyHeader: string | null;
	chatPath: string | null;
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
		mode: 'controlled',
		validateInputOnBlur: true,
		initialValues: {
			name: provider?.name ?? '',
			kind: provider?.kind ?? 'ollama',
			baseUrl: provider?.baseUrl ?? 'http://localhost:11434',
			model: provider?.model ?? '',
			models: provider?.models ?? (provider ? [provider.model] : []),
			apiKey: '',
			useCustomKeyHeader: Boolean(provider?.apiKeyHeader),
			apiKeyHeader: provider?.apiKeyHeader ?? '',
			chatPath: provider?.chatPath ?? '',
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
			chatPath: (value) => {
				const path = value.trim();
				if (!path) {
					return null;
				}
				return /^\/[A-Za-z0-9._~!$&'()+,;=:@-]+(\/[A-Za-z0-9._~!$&'()+,;=:@-]+)*\/?$/.test(
					path,
				) &&
					!path
						.split('/')
						.some((segment) => segment === '.' || segment === '..')
					? null
					: SETTINGS_LLM_LABELS.providerForm.chatPathInvalid;
			},
			apiKeyHeader: (value, { useCustomKeyHeader }) =>
				useCustomKeyHeader &&
				!/^[!#$%&'*+.^_`|~0-9A-Za-z-]{1,128}$/.test(value.trim())
					? SETTINGS_LLM_LABELS.providerForm.keyHeaderInvalid
					: null,
			model: (value) =>
				value.trim().length === 0
					? SETTINGS_LLM_LABELS.providerForm.modelRequired
					: null,
		},
	});

	const discovery = useMutation(discoverReadmeModels);
	const { baseUrl, kind, apiKey, clearApiKey } = form.values;
	const discoveryConfig = {
		providerId: provider?.id,
		kind,
		baseUrl: baseUrl.trim(),
		apiKey: apiKey.trim() || undefined,
		clearApiKey,
		apiKeyHeader: form.values.useCustomKeyHeader
			? form.values.apiKeyHeader.trim()
			: null,
	};
	const matchesForm =
		discovery.variables?.baseUrl === discoveryConfig.baseUrl &&
		discovery.variables.kind === kind &&
		discovery.variables.apiKey === discoveryConfig.apiKey &&
		discovery.variables.clearApiKey === clearApiKey &&
		discovery.variables.apiKeyHeader === discoveryConfig.apiKeyHeader;

	const handleModelsChange = (values: string[]) => {
		const models = [
			...new Set(values.map((value) => value.trim()).filter(Boolean)),
		];
		form.setValues({
			models,
			model: models.includes(form.values.model)
				? form.values.model
				: (models[0] ?? ''),
		});
	};

	return {
		form,
		models: matchesForm ? discovery.data : undefined,
		discoveryError: matchesForm ? discovery.error : null,
		isDiscovering: discovery.isLoading,
		loadModels: () => {
			if (!form.validateField('apiKeyHeader').hasError) {
				discovery.mutate(discoveryConfig);
			}
		},
		handleModelsChange,
		handleSubmit: form.onSubmit(async (values) => {
			await onSubmit({
				name: values.name.trim(),
				kind: values.kind,
				baseUrl: values.baseUrl.trim(),
				model: values.model.trim(),
				models: values.models,
				apiKey: values.apiKey.trim() || null,
				apiKeyHeader: values.useCustomKeyHeader
					? values.apiKeyHeader.trim()
					: null,
				chatPath: values.chatPath.trim() || null,
				isDefault: values.isDefault,
				isActive: values.isActive,
				clearApiKey: values.clearApiKey,
			});
		}),
	};
};
