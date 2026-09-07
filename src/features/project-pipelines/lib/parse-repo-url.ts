import { normalizeHost } from '@/shared/lib/scm-provider';

export type ParsedRepoType = {
	host: string;
	path: string;
};

// Recognises https://host/group/…/repo(.git) and git@host:group/…/repo.git.
// The host is later matched against integration.provider, so unrelated hosts
// (docs links etc.) are filtered out downstream.
export const parseRepoUrl = (
	repoUrl: string | undefined,
): ParsedRepoType | null => {
	if (!repoUrl) {
		return null;
	}

	try {
		const parsed = new URL(repoUrl);
		const segments = parsed.pathname.split('/').filter(Boolean);

		if (segments.length < 2) {
			return null;
		}

		return {
			host: normalizeHost(parsed.hostname),
			path: segments.join('/').replace(/\.git$/, ''),
		};
	} catch {
		const sshMatch = repoUrl.match(/^git@([^:]+):(.+)$/);

		if (!sshMatch) {
			return null;
		}

		return {
			host: normalizeHost(sshMatch[1]),
			path: sshMatch[2].replace(/\.git$/, ''),
		};
	}
};
