import { OrganizationCreateFormCard } from '@/views/organization-create/ui/form';
import css from './index.module.css';

export const OrganizationCreateView = () => {
	return (
		<div className={css.root}>
			<OrganizationCreateView.Form />
		</div>
	);
};

OrganizationCreateView.Form = OrganizationCreateFormCard;
