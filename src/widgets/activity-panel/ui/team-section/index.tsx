import { ContentBuilder } from '@/shared/ui/content-builder';
import { EmptyState } from '@/shared/ui/empty-state';
import { ErrorState } from '@/shared/ui/error-state';
import { ACTIVITY_PANEL_LABELS } from '@/widgets/activity-panel/constants';
import { usePanelContacts } from '@/widgets/activity-panel/hooks/use-panel-contacts';
import css from '@/widgets/activity-panel/index.module.css';
import { ContactItem } from '@/widgets/activity-panel/ui/contact-item';
import { PanelSection } from '@/widgets/activity-panel/ui/panel-section';

export const TeamSection = () => {
	const { state, handlers } = usePanelContacts();

	return (
		<PanelSection title={ACTIVITY_PANEL_LABELS.contacts}>
			<ContentBuilder
				{...state}
				empty={
					<EmptyState
						variant='inline'
						title={ACTIVITY_PANEL_LABELS.contactsEmpty}
					/>
				}
				error={
					<ErrorState
						title={ACTIVITY_PANEL_LABELS.contactsError}
						onRetry={handlers.handleRetry}
					/>
				}
			>
				{(contacts) => (
					<ul className={css.list}>
						{contacts.map((contact) => (
							<li key={contact.id}>
								<ContactItem contact={contact} />
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</PanelSection>
	);
};
