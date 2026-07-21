import { buildCreateProjectDto } from '@/views/project-form/lib/build-create-project-dto';
import type { ProjectFormStateType } from '@/views/project-form/types';

export const buildUpdateProjectDto = (state: ProjectFormStateType) =>
	buildCreateProjectDto(state);
