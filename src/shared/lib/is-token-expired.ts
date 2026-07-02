/**
 * Decodes a JWT `exp` claim without verifying the signature to decide whether a
 * proactive refresh is needed. Runs in the Edge middleware runtime.
 * Not a security gate — only a "should we refresh" heuristic.
 */
export const isTokenExpired = (token: string, skewSeconds = 10): boolean => {
	try {
		const payload = token.replaceAll('"', '').split('.')[1];
		if (!payload) return true;

		const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
		const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
		const { exp } = JSON.parse(atob(padded)) as { exp?: number };

		if (typeof exp !== 'number') return false;

		return exp * 1000 <= Date.now() + skewSeconds * 1000;
	} catch {
		return true;
	}
};
