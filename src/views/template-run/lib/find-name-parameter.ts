import {
	type StringTemplateParameterType,
	TemplateParameterKind,
	type TemplateType,
} from '@/entities/template';
import { SERVICE_NAME_PARAMETER_KEYS } from '@/views/template-run/constants';

export const findNameParameter = (
	template: TemplateType,
): StringTemplateParameterType | null => {
	const parameters = template.parameters ?? [];

	for (const key of SERVICE_NAME_PARAMETER_KEYS) {
		const parameter = parameters.find(
			(param) =>
				param.kind === TemplateParameterKind.STRING && param.name === key,
		);
		if (parameter && parameter.kind === TemplateParameterKind.STRING) {
			return parameter;
		}
	}
	return null;
};
