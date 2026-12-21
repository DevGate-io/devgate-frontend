import { BASE_FORM_DEFAULTS } from '@/shared/lib/form-defaults';
import {
	createNameValidator,
	createSlugValidator,
} from '@/shared/lib/form-validators';
import { TEAM_FORM_LABELS } from '@/views/team-form/constants';
import type { TeamFormStateType } from '@/views/team-form/types';

export const TEAM_FORM_DEFAULT_STATE: TeamFormStateType = {
	...BASE_FORM_DEFAULTS,
	departmentId: '',
};

export const TEAM_FORM_VALIDATORS = {
	name: createNameValidator('Название обязательно', 'Минимум 2 символа'),
	slug: createSlugValidator('Слаг обязателен', 'Минимум 3 символа'),
	departmentId: (value: string) =>
		value ? null : TEAM_FORM_LABELS.department.required,
};
