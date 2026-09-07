import { notFound } from 'next/navigation';
import { IntegrationKind } from '@/entities/integration';
import { getIntegrations } from '@/shared/api/integrations/get-integrations.server';
import { getTemplateById } from '@/shared/api/templates/get-template-by-id.server';
import { EditTemplateView } from '@/views/template-form/edit';

type TemplateEditPageProps = {
	params: Promise<{ id: string }>;
};

const TemplateEditPage = async ({ params }: TemplateEditPageProps) => {
	const { id } = await params;
	const [template, integrations] = await Promise.all([
		getTemplateById(id),
		getIntegrations(),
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
