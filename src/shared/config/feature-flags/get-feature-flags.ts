import type { FeatureFlagsType } from '@/shared/config/feature-flags/types';

const isEnabled = (value: string | undefined) => value?.trim() === 'true';

// Читается из серверного env в момент вызова (рантайм), а не вшивается в бандл:
// флаг переключается через env/ConfigMap без пересборки образа.
// Только для серверного кода (RSC, proxy); клиент получает значение через FeatureFlagsProvider.
export const getFeatureFlags = (): FeatureFlagsType => ({
	dailySummary: isEnabled(process.env.FEATURE_DAILY_SUMMARY),
});
