import type { ProjectType } from '@/entities/project';
import type { ServiceType } from '@/entities/service';
import type { TeamType } from '@/entities/team';

export const buildTargetLabelMap = (
	services: ServiceType[],
	teams: TeamType[],
	projects: ProjectType[],
): Record<string, string> =>
	Object.fromEntries([
		...services.map((service): [string, string] => [service.id, service.name]),
		...teams.map((team): [string, string] => [team.id, team.name]),
		...projects.map((project): [string, string] => [project.id, project.name]),
	]);
