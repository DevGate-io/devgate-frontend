import { Card, Stack, Text, Title } from '@mantine/core';
import { RegisterForm } from '@/features/register-form';
import { REGISTER_CARD_LABELS } from '@/views/register/constants';
import css from './index.module.css';

export const RegisterFormCard = () => {
	return (
		<Card className={css.card} p={24} radius='xl' shadow='md'>
			<Stack gap={4} align='center'>
				<Title order={1} fz='h4' fw={700}>
					{REGISTER_CARD_LABELS.title}
				</Title>
				<Text fz='sm' c='dimmed' ta='center'>
					{REGISTER_CARD_LABELS.subtitle}
				</Text>
			</Stack>

			<RegisterForm className={css.form} />
		</Card>
	);
};