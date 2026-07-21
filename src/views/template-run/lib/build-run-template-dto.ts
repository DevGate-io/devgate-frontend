import type { RunTemplateDtoType } from '@/shared/api/templates/run-template';
import type { TemplateRunFormStateType } from '@/views/template-run/types';

const trimOrUndefined = (value: string): string | undefined => {
	const trimmed = value.trim();
	return trimmed.length > 0 ? trimmed : undefined;
};

export const buildRunTemplateDto = (
	state: TemplateRunFormStateType,
): RunTemplateDtoType => {
	return {
		newRepoName: state.newRepoName.trim(),
		private: state.private,
		description: trimOrUndefined(state.description),
		ownerTeamId: state.ownerTeamId.trim(),
		projectId: state.projectId.trim(),
	};
};
