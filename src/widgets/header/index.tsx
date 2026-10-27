import { OrganizationSwitcher } from '@/features/organization-switcher';
import { HeaderActions } from '@/widgets/header/ui/header-actions';
import { SearchField } from '@/widgets/header/ui/search-field';
import css from './index.module.css';

export const Header = () => {
	return (
		<>
			<OrganizationSwitcher />
			<span className={css.divider} aria-hidden='true' />
			<SearchField />
			<span className={css.divider} aria-hidden='true' />
			<HeaderActions />
		</>
	);
};
