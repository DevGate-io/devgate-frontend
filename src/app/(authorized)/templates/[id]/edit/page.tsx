import { notFound } from 'next/navigation';
import { IntegrationKind } from '@/entities/integration';
import { integrationsServerRepository } from '@/shared/api/integrations/repository.server';
import { templatesServerRepository } from '@/shared/api/templates/repository.server';
import { EditTemplateView } from '@/views/template-form/edit';

type TemplateEditPageProps = {
	params: Promise<{ id: string }>;
};

const TemplateEditPage = async ({ params }: TemplateEditPageProps) => {
	const { id } = await params;
	const [template, integrations] = await Promise.all([
		templatesServerRepository.getById(id),
		integrationsServerRepository.list(),
	]);

	if (!template) {
		notFound();
	}

	const scmIntegrations = integrations.filter(
		(integration) => integration.kind === IntegrationKind.SCM,
	);

	return (
		<EditTemplateView template={template} integrations={scmIntegrations} />
	);
};

export default TemplateEditPage;
