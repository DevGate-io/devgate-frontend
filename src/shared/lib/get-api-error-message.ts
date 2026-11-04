import axios from 'axios';

type ApiErrorBodyType = {
	code?: unknown;
	detail?: unknown;
	message?: unknown;
};

const isErrorBody = (value: unknown): value is ApiErrorBodyType =>
	typeof value === 'object' && value !== null;

export const getApiErrorMessage = (
	error: unknown,
	fallback: string,
): string => {
	if (!axios.isAxiosError(error)) {
		return error instanceof Error ? error.message : fallback;
	}

	const body: unknown = error.response?.data;

	if (isErrorBody(body)) {
		if (typeof body.message === 'string' && body.message.length > 0) {
			return body.message;
		}

		if (typeof body.detail === 'string' && body.detail.length > 0) {
			return body.detail;
		}
	}

	return error.message || fallback;
};
