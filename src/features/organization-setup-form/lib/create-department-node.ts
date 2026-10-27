import { randomId } from '@mantine/hooks';
import type { DepartmentFormNodeType } from '@/features/organization-setup-form/types';

export const createDepartmentNode = (): DepartmentFormNodeType => ({
	key: randomId(),
	name: '',
	children: [],
});
