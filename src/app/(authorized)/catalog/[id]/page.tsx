import { notFound } from 'next/navigation';
import { AuditTargetType } from '@/entities/audit-event';
import { auditServerRepository } from '@/shared/api/audit/repository.server';
import { projectsServerRepository } from '@/shared/api/projects/repository.server';
import { servicesServerRepository } from '@/shared/api/services/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { usersServerRepository } from '@/shared/api/users/repository.server';
import { ServiceDetailView } from '@/views/service-detail';
import { computeServiceGraph } from '@/views/service-detail/lib/compute-service-graph';

const RECENT_ACTIVITY_LIMIT = 5;

type ServiceDetailPageProps = {
	params: Promise<{ id: string }>;
};

const ServiceDetailPage = async ({ params }: ServiceDetailPageProps) => {
	const { id } = await params;
	const service = await servicesServerRepository.getById(id);

	if (!service) {
		notFound();
	}

	const [allServices, allEvents, users, teams, projects] = await Promise.all([
		servicesServerRepository.list(),
		auditServerRepository.list(),
		usersServerRepository.list(),
		teamsServerRepository.list(),
		projectsServerRepository.list(),
	]);

	const serviceGraph = computeServiceGraph(service.id, allServices);
	const ownerTeam = teams.find((team) => team.id === service.ownerTeamId);
	const project = projects.find(
		(candidate) => candidate.id === service.projectId,
	);

	const events = allEvents
		.filter(
			(event) =>
				event.target.type === AuditTargetType.SERVICE &&
				event.target.id === service.id,
		)
		.slice(0, RECENT_ACTIVITY_LIMIT);

	const usersById = Object.fromEntries(
		users.map((user) => [user.id, user.fullName]),
	);

	return (
		<ServiceDetailView
			service={service}
			serviceGraph={serviceGraph}
			events={events}
			usersById={usersById}
			ownerTeam={ownerTeam}
			project={project}
		/>
	);
};

export default ServiceDetailPage;
