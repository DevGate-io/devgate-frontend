import { notFound } from 'next/navigation';
import { projectsServerRepository } from '@/shared/api/projects/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { templatesServerRepository } from '@/shared/api/templates/repository.server';
import { TemplateRunView } from '@/views/template-run';

type TemplateRunPageProps = {
	params: Promise<{ id: string }>;
};

const TemplateRunPage = async ({ params }: TemplateRunPageProps) => {
	const { id } = await params;
	const [template, teams, projects] = await Promise.all([
		templatesServerRepository.getById(id),
		teamsServerRepository.list(),
		projectsServerRepository.list(),
	]);

	if (!template) {
		notFound();
	}

	return (
		<TemplateRunView template={template} teams={teams} projects={projects} />
	);
};

export default TemplateRunPage;
