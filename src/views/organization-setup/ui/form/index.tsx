import { Card, Stack, Text, Title } from '@mantine/core';
import { OrganizationSetupForm } from '@/features/organization-setup-form';
import { pageConfig } from '@/shared/config/page.config';
import { ORGANIZATION_SETUP_CARD_LABELS } from '@/views/organization-setup/constants';
import css from './index.module.css';

export const OrganizationSetupFormCard = () => {
	return (
		<Card className={css.card} p={24} radius='xl' shadow='md'>
			<Stack gap={4} align='center'>
				<Title order={1} fz='h4' fw={700}>
					{ORGANIZATION_SETUP_CARD_LABELS.title}
				</Title>
				<Text fz='sm' c='dimmed' ta='center'>
					{ORGANIZATION_SETUP_CARD_LABELS.subtitle}
				</Text>
			</Stack>

			<OrganizationSetupForm
				className={css.form}
				redirectTo={pageConfig.base}
			/>
		</Card>
	);
};
