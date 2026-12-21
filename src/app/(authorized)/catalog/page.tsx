import { parseHealthFilter } from '@/shared/api/services/lib/parse-health-filter';
import { servicesServerRepository } from '@/shared/api/services/repository.server';
import { CatalogView } from '@/views/catalog';

type CatalogSearchParamsType = {
	q?: string;
	health?: string;
	tags?: string;
};

type CatalogPageProps = {
	searchParams: Promise<CatalogSearchParamsType>;
};

const parseTags = (raw: string | undefined): string[] | undefined => {
	if (!raw) return undefined;
	const list = raw.split(',').filter(Boolean);
	return list.length > 0 ? list : undefined;
};

const CatalogPage = async ({ searchParams }: CatalogPageProps) => {
	const params = await searchParams;
	const [services, availableTags] = await Promise.all([
		servicesServerRepository.list({
			search: params.q,
			health: parseHealthFilter(params.health),
			tags: parseTags(params.tags),
		}),
		servicesServerRepository.getTags(),
	]);

	return <CatalogView services={services} availableTags={availableTags} />;
};

export default CatalogPage;
