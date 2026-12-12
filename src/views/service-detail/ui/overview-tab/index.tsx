import type { FC } from 'react';
import type { AuditEventType } from '@/entities/audit-event';
import type { ProjectType } from '@/entities/project';
import type { ServiceType } from '@/entities/service';
import type { TeamType } from '@/entities/team';
import { HealthPanel } from '@/views/service-detail/ui/health-panel';
import { RecentActivityPanel } from '@/views/service-detail/ui/recent-activity-panel';
import css from './index.module.css';
import { EnvironmentsPanel } from './ui/environments-panel';
import { ServiceTagsMetaPanel } from './ui/service-tags-meta-panel';

type OverviewTabProps = {
	service: ServiceType;
	events: AuditEventType[];
	usersById: Record<string, string>;
	ownerTeam: TeamType | undefined;
	project: ProjectType | undefined;
};

export const OverviewTab: FC<OverviewTabProps> = ({
	service,
	events,
	usersById,
	ownerTeam,
	project,
}) => {
	return (
		<section className={css.root}>
			<HealthPanel service={service} />

			<RecentActivityPanel events={events} usersById={usersById} />
			<ServiceTagsMetaPanel
				service={service}
				ownerTeam={ownerTeam}
				project={project}
			/>

			<EnvironmentsPanel environments={service.environments} />
		</section>
	);
};
