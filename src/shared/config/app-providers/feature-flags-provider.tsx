'use client';

import {
	createContext,
	type FC,
	type PropsWithChildren,
	useContext,
} from 'react';
import {
	DEFAULT_FEATURE_FLAGS,
	type FeatureFlagsType,
} from '@/shared/config/feature-flags/types';

const FeatureFlagsContext = createContext<FeatureFlagsType>(
	DEFAULT_FEATURE_FLAGS,
);

type FeatureFlagsProviderProps = PropsWithChildren<{
	flags: FeatureFlagsType;
}>;

export const FeatureFlagsProvider: FC<FeatureFlagsProviderProps> = ({
	flags,
	children,
}) => (
	<FeatureFlagsContext.Provider value={flags}>
		{children}
	</FeatureFlagsContext.Provider>
);

export const useFeatureFlags = () => useContext(FeatureFlagsContext);
