import { notFound } from 'next/navigation';
import { AuditTargetType } from '@/entities/audit-event';
import { getAuditEvents } from '@/shared/api/audit/get-audit-events';
import { getProjects } from '@/shared/api/projects/get-projects';
import { getServiceById } from '@/shared/api/services/get-service-by-id';
import { getServices } from '@/shared/api/services/get-services';
import { getTeams } from '@/shared/api/teams/get-teams';
import { getUsers } from '@/shared/api/users/get-users';
import { ServiceDetailView } from '@/views/service-detail';
import { computeServiceGraph } from '@/views/service-detail/lib/compute-service-graph';

const RECENT_ACTIVITY_LIMIT = 5;

type ServiceDetailPageProps = {
	params: Promise<{ id: string }>;
};

const ServiceDetailPage = async ({ params }: ServiceDetailPageProps) => {
	const { id } = await params;
	const service = await getServiceById(id);

	if (!service) {
		notFound();
	}

	const [allServices, allEvents, users, teams, projects] = await Promise.all([
		getServices(),
		getAuditEvents(),
		getUsers(),
		getTeams(),
		getProjects(),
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
