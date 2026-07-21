import type { CreateProjectDtoType } from '@/shared/api/projects/create-project';
import type { ProjectFormStateType } from '@/views/project-form/types';

const trimOrUndefined = (value: string): string | undefined => {
	const trimmed = value.trim();
	return trimmed.length > 0 ? trimmed : undefined;
};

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
