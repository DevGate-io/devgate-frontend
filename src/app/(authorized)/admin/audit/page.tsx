import { AuditAction } from '@/entities/audit-event';
import { auditServerRepository } from '@/shared/api/audit/repository.server';
import { usersServerRepository } from '@/shared/api/users/repository.server';
import { AdminAuditView } from '@/views/admin-audit';
import { ADMIN_AUDIT_PAGE_SIZE } from '@/views/admin-audit/constants';

type AdminAuditPageProps = {
	searchParams: Promise<{
		action?: string;
		actor?: string;
		from?: string;
		to?: string;
		page?: string;
	}>;
};

const isAuditAction = (value: string | undefined): value is AuditAction =>
	!!value && (Object.values(AuditAction) as string[]).includes(value);

const AdminAuditPage = async ({ searchParams }: AdminAuditPageProps) => {
	const params = await searchParams;
	const parsedActions = (
		params.action?.split(',').filter(Boolean) ?? []
	).filter(isAuditAction);
	const parsedActorIds = params.actor?.split(',').filter(Boolean) ?? [];

	const [events, users] = await Promise.all([
		auditServerRepository.list({
			action: parsedActions,
			actorIds: parsedActorIds,
			from: params.from,
			to: params.to,
		}),
		usersServerRepository.list(),
	]);

	const totalPages = Math.max(
		1,
		Math.ceil(events.length / ADMIN_AUDIT_PAGE_SIZE),
	);
	const requestedPage = Number(params.page) || 1;
	const page = Math.min(Math.max(requestedPage, 1), totalPages);
	const pageEvents = events.slice(
		(page - 1) * ADMIN_AUDIT_PAGE_SIZE,
		page * ADMIN_AUDIT_PAGE_SIZE,
	);

	return (
		<AdminAuditView
			events={pageEvents}
			users={users}
			page={page}
			totalPages={totalPages}
		/>
	);
};

export default AdminAuditPage;
