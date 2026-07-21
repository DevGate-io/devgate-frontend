import type { TemplateType } from '@/entities/template';
import { findNameParameter } from '@/views/template-run/lib/find-name-parameter';
import type { TemplateRunFormStateType } from '@/views/template-run/types';

// Best-effort prefill: reuses the same string-parameter heuristic the old
// parameter-driven form used, in case a template still carries decorative
// parameters with a sensible default name.
export const buildFormDefaults = (
	template: TemplateType,
): TemplateRunFormStateType => {
	const nameParameter = findNameParameter(template);
	const newRepoName =
		nameParameter && typeof nameParameter.default === 'string'
			? nameParameter.default
			: '';

	return {
		newRepoName,
		private: true,
		description: '',
		ownerTeamId: '',
		projectId: '',
	};
};
