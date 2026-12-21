import { IntegrationKind } from '@/entities/integration';
import { integrationsServerRepository } from '@/shared/api/integrations/repository.server';
import { CreateTemplateView } from '@/views/template-form';

const TemplatesNewPage = async () => {
	const integrations = await integrationsServerRepository.list();
	const scmIntegrations = integrations.filter(
		(integration) => integration.kind === IntegrationKind.SCM,
	);

	return <CreateTemplateView integrations={scmIntegrations} />;
};

export default TemplatesNewPage;
