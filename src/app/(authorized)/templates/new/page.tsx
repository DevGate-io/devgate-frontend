import { IntegrationKind } from '@/entities/integration';
import { getIntegrations } from '@/shared/api/integrations/get-integrations.server';
import { CreateTemplateView } from '@/views/template-form';

const TemplatesNewPage = async () => {
	const integrations = await getIntegrations();
	const scmIntegrations = integrations.filter(
		(integration) => integration.kind === IntegrationKind.SCM,
	);

	return <CreateTemplateView integrations={scmIntegrations} />;
};

export default TemplatesNewPage;
