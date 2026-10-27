import { TableSkeleton } from '@/shared/ui/page-skeleton';

const AdminOrganizationLoading = () => (
	<TableSkeleton rows={6} withToolbar={false} />
);

export default AdminOrganizationLoading;
