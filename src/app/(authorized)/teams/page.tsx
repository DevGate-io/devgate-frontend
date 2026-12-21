import { getDepartmentOptions } from '@/entities/organization/lib/get-department-options';
import { organizationsServerRepository } from '@/shared/api/organizations/repository.server';
import { servicesServerRepository } from '@/shared/api/services/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { TeamsView } from '@/views/teams';

type TeamsSearchParamsType = {
	q?: string;
};

type TeamsPageProps = {
	searchParams: Promise<TeamsSearchParamsType>;
};

const TeamsPage = async ({ searchParams }: TeamsPageProps) => {
	const params = await searchParams;
	const [teams, services, organizations] = await Promise.all([
		teamsServerRepository.list({ search: params.q }),
		servicesServerRepository.list(),
		organizationsServerRepository.list(),
	]);
	const departmentNames = Object.fromEntries(
		getDepartmentOptions(organizations).map(({ value, label }) => [
			value,
			label,
		]),
	);

	return (
		<TeamsView
			teams={teams}
			services={services}
			departmentNames={departmentNames}
		/>
	);
};

export default TeamsPage;
