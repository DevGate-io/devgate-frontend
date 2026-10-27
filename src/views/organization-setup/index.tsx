import { OrganizationSetupFormCard } from '@/views/organization-setup/ui/form';
import css from './index.module.css';

export const OrganizationSetupView = () => {
	return (
		<div className={css.root}>
			<OrganizationSetupView.Form />
		</div>
	);
};

OrganizationSetupView.Form = OrganizationSetupFormCard;
