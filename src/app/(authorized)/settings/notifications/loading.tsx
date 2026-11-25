import { TableSkeleton } from '@/shared/ui/page-skeleton';

const ProfileNotificationsLoading = () => (
	<TableSkeleton rows={3} withToolbar={false} />
);

export default ProfileNotificationsLoading;
