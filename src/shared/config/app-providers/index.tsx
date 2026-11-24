'use client';

import { type MantineColorScheme, MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { type FC, type PropsWithChildren, useState } from 'react';
import { QueryClient, QueryClientProvider } from 'react-query';
import { AuthProvider } from '@/shared/config/app-providers/auth-provider';
import { FeatureFlagsProvider } from '@/shared/config/app-providers/feature-flags-provider';
import type { FeatureFlagsType } from '@/shared/config/feature-flags/types';
import { AppTheme, cookieColorSchemeManager } from '@/shared/config/theme';

type AppProvidersProps = PropsWithChildren<{
	defaultColorScheme?: MantineColorScheme;
	featureFlags: FeatureFlagsType;
}>;

export const AppProviders: FC<AppProvidersProps> = ({
	children,
	defaultColorScheme = 'light',
	featureFlags,
}) => {
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: {
						refetchOnWindowFocus: false,
						retry: false,
					},
				},
			}),
	);

	return (
		<MantineProvider
			theme={AppTheme}
			defaultColorScheme={defaultColorScheme}
			colorSchemeManager={cookieColorSchemeManager()}
		>
			<Notifications />
			<QueryClientProvider client={queryClient}>
				<FeatureFlagsProvider flags={featureFlags}>
					<AuthProvider>{children}</AuthProvider>
				</FeatureFlagsProvider>
			</QueryClientProvider>
		</MantineProvider>
	);
};
