export const normalizeHost = (host: string): string =>
	host
		.trim()
		.toLowerCase()
		.replace(/^www\./, '');

export const isGithubProvider = (provider: string): boolean =>
	normalizeHost(provider) === 'github.com';

export const isGitlabProvider = (provider: string): boolean =>
	normalizeHost(provider).includes('gitlab');

export const gitlabTokenCreateUrl = (provider: string): string =>
	`https://${normalizeHost(provider)}/-/user_settings/personal_access_tokens?name=DevGate&scopes=api,read_api,read_repository`;
