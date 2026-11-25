import { type AuditEventType, AuditTargetType } from '@/entities/audit-event';
import type { ServiceType } from '@/entities/service';
import type { TeamType } from '@/entities/team';
import { TOP_SERVICES_LIMIT } from '@/views/home/constants';
import { getBucketIndex } from '@/views/home/lib/get-bucket-index';
import { getInitials } from '@/views/home/lib/get-initials';
import type { HomePeriodType, TopServiceType } from '@/views/home/types';

const countActivityByService = (
	events: AuditEventType[],
	now: number,
	period: HomePeriodType,
): Map<string, number> => {
	const activity = new Map<string, number>();

	for (const event of events) {
		if (event.target.type !== AuditTargetType.SERVICE) continue;
		if (getBucketIndex(Date.parse(event.createdAt), now, period) < 0) continue;

		activity.set(event.target.id, (activity.get(event.target.id) ?? 0) + 1);
	}

	return activity;
};

/** Services with at least one audit event in the period, most active first. */
export const buildTopServices = (
	services: ServiceType[],
	events: AuditEventType[],
	teams: TeamType[],
	now: number,
	period: HomePeriodType,
): TopServiceType[] => {
	const teamNameById = new Map(teams.map((team) => [team.id, team.name]));
	const activityByService = countActivityByService(events, now, period);

	const ranked = services
		.map((service) => ({
			service,
			activity: activityByService.get(service.id) ?? 0,
		}))
		.filter(({ activity }) => activity > 0)
		.sort((a, b) => b.activity - a.activity)
		.slice(0, TOP_SERVICES_LIMIT);

	const maxActivity = Math.max(1, ...ranked.map(({ activity }) => activity));

	return ranked.map(({ service, activity }) => ({
		id: service.id,
		name: service.name,
		initials: getInitials(service.name),
		ownerTeamId: service.ownerTeamId,
		ownerTeamName: teamNameById.get(service.ownerTeamId) ?? service.ownerTeamId,
		health: service.health,
		activity,
		usagePercent: Math.round((activity / maxActivity) * 100),
	}));
};
