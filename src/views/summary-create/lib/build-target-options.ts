import type { ProjectType } from '@/entities/project';
import type { ServiceType } from '@/entities/service';
import { SummaryTargetType } from '@/entities/summary';
import type { TeamType } from '@/entities/team';

type BuildTargetOptionsParams = {
	targetType: SummaryTargetType | null;
	services: ServiceType[];
	teams: TeamType[];
	projects: ProjectType[];
};

export const buildTargetOptions = ({
	targetType,
	services,
	teams,
	projects,
}: BuildTargetOptionsParams) => {
	if (targetType === SummaryTargetType.SERVICE) {
		return services.map((service) => ({
			value: service.id,
			label: service.name,
		}));
	}

	if (targetType === SummaryTargetType.TEAM) {
		return teams.map((team) => ({ value: team.id, label: team.name }));
	}

	if (targetType === SummaryTargetType.PROJECT) {
		return projects.map((project) => ({
			value: project.id,
			label: project.name,
		}));
	}

	return [];
};
