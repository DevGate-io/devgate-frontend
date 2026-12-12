type EntityOptionSourceType = {
	id: string;
	name: string;
	isDefault: boolean;
};

type EntityOptionType = {
	value: string;
	label: string;
};

type ModelProviderType = {
	models: string[];
	model: string;
};

const DEFAULT_SUFFIX = 'по умолчанию';

export const buildEntityOptions = (
	entities: EntityOptionSourceType[],
): EntityOptionType[] =>
	entities.map((entity) => ({
		value: entity.id,
		label: entity.isDefault
			? `${entity.name} · ${DEFAULT_SUFFIX}`
			: entity.name,
	}));

export const getProviderModelOptions = (
	provider: ModelProviderType | null | undefined,
): string[] => provider?.models ?? (provider ? [provider.model] : []);
