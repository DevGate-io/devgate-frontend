import type { ProjectType } from '@/entities/project';
import type { ProjectFormStateType } from '@/views/project-form/types';

export const projectToFormState = (
	project: ProjectType,
): ProjectFormStateType => {
	return {
		name: project.name,
		slug: project.slug,
		description: project.description ?? '',
		teamId: project.teamId,
	};
};
