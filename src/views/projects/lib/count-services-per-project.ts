import type { ServiceType } from '@/entities/service';

export const countServicesPerProject = (
	services: ServiceType[],
): Record<string, number> => {
	const counts: Record<string, number> = {};
	for (const service of services) {
		counts[service.projectId] = (counts[service.projectId] ?? 0) + 1;
	}
	return counts;
};
