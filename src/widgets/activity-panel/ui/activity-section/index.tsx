import { ContentBuilder } from '@/shared/ui/content-builder';
import { EmptyState } from '@/shared/ui/empty-state';
import { ErrorState } from '@/shared/ui/error-state';
import { ACTIVITY_PANEL_LABELS } from '@/widgets/activity-panel/constants';
import { usePanelActivity } from '@/widgets/activity-panel/hooks/use-panel-activity';
import css from '@/widgets/activity-panel/index.module.css';
import { PanelSection } from '@/widgets/activity-panel/ui/panel-section';
import { TimelineItem } from '@/widgets/activity-panel/ui/timeline-item';

export const ActivitySection = () => {
	const { state, handlers } = usePanelActivity();

	return (
		<PanelSection title={ACTIVITY_PANEL_LABELS.activities}>
			<ContentBuilder
				{...state}
				empty={
					<EmptyState
						variant='inline'
						title={ACTIVITY_PANEL_LABELS.activitiesEmpty}
					/>
				}
				error={
					<ErrorState
						title={ACTIVITY_PANEL_LABELS.activitiesError}
						onRetry={handlers.handleRetry}
					/>
				}
			>
				{(activities) => (
					<ol className={css.list}>
						{activities.map(({ id, ...activity }) => (
							<li key={id}>
								<TimelineItem {...activity} />
							</li>
						))}
					</ol>
				)}
			</ContentBuilder>
		</PanelSection>
	);
};
