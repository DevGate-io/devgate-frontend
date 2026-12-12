import { isGithubProvider, isGitlabProvider } from '@/shared/lib/scm-provider';

export const supportsTokenConnect = (provider: string): boolean =>
	isGithubProvider(provider) || isGitlabProvider(provider);
