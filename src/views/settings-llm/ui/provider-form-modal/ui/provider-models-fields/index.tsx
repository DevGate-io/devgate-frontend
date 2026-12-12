import { Button, Select, TagsInput, Text } from '@mantine/core';
import type { FC, ReactNode } from 'react';
import { SETTINGS_LLM_LABELS } from '@/views/settings-llm/constants';

type ProviderModelsFieldsProps = {
	models: string[] | undefined;
	modelOptions: string[];
	modelValue: string;
	modelError?: ReactNode;
	discoveryErrorMessage: string | null;
	isDiscovering: boolean;
	isDiscoverDisabled: boolean;
	isNoModels: boolean;
	onLoadModels: () => void;
	onModelsChange: (values: string[]) => void;
	onModelChange: (value: string | null) => void;
};

export const ProviderModelsFields: FC<ProviderModelsFieldsProps> = ({
	models,
	modelOptions,
	modelValue,
	modelError,
	discoveryErrorMessage,
	isDiscovering,
	isDiscoverDisabled,
	isNoModels,
	onLoadModels,
	onModelsChange,
	onModelChange,
}) => {
	const labels = SETTINGS_LLM_LABELS.providerForm;

	return (
		<>
			<Button
				type='button'
				variant='light'
				disabled={isDiscoverDisabled}
				loading={isDiscovering}
				onClick={onLoadModels}
			>
				{labels.loadModels}
			</Button>
			{discoveryErrorMessage && (
				<Text component='p' c='red' role='alert'>
					{discoveryErrorMessage}
				</Text>
			)}
			{isNoModels && <Text component='p'>{labels.noModels}</Text>}
			<TagsInput
				label={labels.models}
				description={labels.modelsHint}
				data={models ?? []}
				value={modelOptions}
				onChange={onModelsChange}
				acceptValueOnBlur={false}
				maxTags={250}
				limit={30}
			/>
			<Select
				label={labels.model}
				data={modelOptions}
				value={modelValue || null}
				onChange={onModelChange}
				error={modelError}
				allowDeselect={false}
			/>
		</>
	);
};
