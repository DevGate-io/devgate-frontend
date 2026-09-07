import type { CreateProjectDtoType } from '@/shared/api/projects/create-project';
import { trimOrUndefined } from '@/shared/lib/form-validators';
import type { ProjectFormStateType } from '@/views/project-form/types';

export const buildCreateProjectDto = (
	state: ProjectFormStateType,
): CreateProjectDtoType => {
	return {
		name: state.name.trim(),
		slug: state.slug.trim(),
		description: trimOrUndefined(state.description),
		teamId: state.teamId.trim(),
	};
};
