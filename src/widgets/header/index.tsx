import { HeaderActions } from '@/widgets/header/ui/header-actions';
import { SearchField } from '@/widgets/header/ui/search-field';
import { SidebarToggle } from '@/widgets/header/ui/sidebar-toggle';

export const Header = () => {
	return (
		<>
			<SidebarToggle />
			<SearchField />
			<HeaderActions />
		</>
	);
};
