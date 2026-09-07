import { notFound } from 'next/navigation';
import { getProjects } from '@/shared/api/projects/get-projects.server';
import { getTeams } from '@/shared/api/teams/get-teams.server';
import { getTemplateById } from '@/shared/api/templates/get-template-by-id.server';
import { TemplateRunView } from '@/views/template-run';

type TemplateRunPageProps = {
	params: Promise<{ id: string }>;
};

const TemplateRunPage = async ({ params }: TemplateRunPageProps) => {
	const { id } = await params;
	const [template, teams, projects] = await Promise.all([
		getTemplateById(id),
		getTeams(),
		getProjects(),
	]);

	if (!template) {
		notFound();
	}

	return (
		<TemplateRunView template={template} teams={teams} projects={projects} />
	);
};

export default TemplateRunPage;
