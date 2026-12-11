import type { ReadmeGenerationEventType } from '@/entities/readme';
import {
	README_EVENT_CODE_LABEL,
	README_EVENT_STAGE_LABEL,
	README_SKIP_REASON_LABEL,
} from '@/entities/readme/labels';
import { formatDuration } from '@/shared/lib/format-duration';

const detailString = (
	event: ReadmeGenerationEventType,
	key: string,
): string | null => {
	const value = event.details?.[key];
	return typeof value === 'string' ? value : null;
};

const detailNumber = (
	event: ReadmeGenerationEventType,
	key: string,
): number | null => {
	const value = event.details?.[key];
	return typeof value === 'number' ? value : null;
};

export const formatGenerationEvent = (
	event: ReadmeGenerationEventType,
): string => {
	const stage = event.stage
		? (README_EVENT_STAGE_LABEL[event.stage] ?? event.stage)
		: null;
	const duration = detailNumber(event, 'duration_ms');
	const reason = detailString(event, 'reason');

	switch (event.code) {
		case 'stage_started':
			return `Запущен этап «${stage ?? 'неизвестный'}»`;
		case 'stage_finished': {
			if (event.details?.aborted === true) {
				const label = reason
					? (README_SKIP_REASON_LABEL[reason] ?? reason)
					: 'без причины';
				return `Этап «${stage ?? 'неизвестный'}» прерван: ${label}`;
			}
			return duration !== null
				? `Этап «${stage ?? 'неизвестный'}» завершён за ${formatDuration(duration)}`
				: `Этап «${stage ?? 'неизвестный'}» завершён`;
		}
		case 'stage_failed': {
			const error = event.message ?? reason;
			return `Этап «${stage ?? 'неизвестный'}» завершился ошибкой${
				error ? `: ${error}` : ''
			}`;
		}
		case 'skipped':
		case 'commit_skipped': {
			const label = reason
				? (README_SKIP_REASON_LABEL[reason] ?? reason)
				: (README_EVENT_CODE_LABEL[event.code] ?? event.code);
			return label;
		}
		case 'failed':
		case 'commit_failed':
		case 'task_publish_failed': {
			const label = README_EVENT_CODE_LABEL[event.code] ?? event.code;
			return event.message ? `${label}: ${event.message}` : label;
		}
		default:
			return README_EVENT_CODE_LABEL[event.code] ?? event.code;
	}
};
