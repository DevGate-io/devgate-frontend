import { Menu } from '@mantine/core';
import { CheckIcon } from '@phosphor-icons/react';
import type { FC } from 'react';
import type { OrganizationType } from '@/entities/organization';
import { ORGANIZATION_SWITCHER_LABELS } from '@/features/organization-switcher/constants';

type OrganizationItemsProps = {
	organizations: OrganizationType[];
	selectedId: string | null;
	isLoaded: boolean;
	isError: boolean;
	onSelect: (id: string) => void;
};

export const OrganizationItems: FC<OrganizationItemsProps> = ({
	organizations,
	selectedId,
	isLoaded,
	isError,
	onSelect,
}) => {
	if (isError) {
		return (
			<Menu.Item disabled>{ORGANIZATION_SWITCHER_LABELS.loadError}</Menu.Item>
		);
	}

	if (isLoaded && organizations.length === 0) {
		return <Menu.Item disabled>{ORGANIZATION_SWITCHER_LABELS.empty}</Menu.Item>;
	}

	return organizations.map((organization) => {
		const isSelected = organization.id === selectedId;

		return (
			<Menu.Item
				key={organization.id}
				aria-current={isSelected ? 'true' : undefined}
				rightSection={isSelected ? <CheckIcon aria-hidden /> : null}
				onClick={() => onSelect(organization.id)}
			>
				{organization.name}
			</Menu.Item>
		);
	});
};
