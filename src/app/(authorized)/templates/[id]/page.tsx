import { notFound } from 'next/navigation';
import { templatesServerRepository } from '@/shared/api/templates/repository.server';
import { TemplateDetailView } from '@/views/template-detail';

type TemplateDetailPageProps = {
	params: Promise<{ id: string }>;
};

const TemplateDetailPage = async ({ params }: TemplateDetailPageProps) => {
	const { id } = await params;
	const template = await templatesServerRepository.getById(id);

	if (!template) {
		notFound();
	}

	return <TemplateDetailView template={template} />;
};

export default TemplateDetailPage;
