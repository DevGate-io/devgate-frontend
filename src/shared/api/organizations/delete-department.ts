import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const deleteDepartment = async (
	organizationId: string,
	departmentId: string,
): Promise<void> => {
	await apiClient.delete(
		`${API_URLS.organizations}/${organizationId}/departments/${departmentId}`,
	);
};
