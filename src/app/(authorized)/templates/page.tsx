import { templatesServerRepository } from '@/shared/api/templates/repository.server';
import { TemplatesView } from '@/views/templates';

const TemplatesPage = async () => {
	const templates = await templatesServerRepository.list();

	return <TemplatesView templates={templates} />;
};

export default TemplatesPage;
