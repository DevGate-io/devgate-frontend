import type { PipelineStreamEventType } from '@/features/project-pipelines/types';

export const parseSseBlock = (
	block: string,
): PipelineStreamEventType | null => {
	let event = 'message';
	const dataLines: string[] = [];

	for (const line of block.split('\n')) {
		if (line.startsWith(':')) {
			continue;
		}

		if (line.startsWith('event:')) {
			event = line.slice(6).trim();
			continue;
		}

		if (line.startsWith('data:')) {
			dataLines.push(line.slice(5).trimStart());
		}
	}

	if (dataLines.length === 0) {
		return null;
	}

	try {
		return {
			type: event,
			data: JSON.parse(dataLines.join('\n')),
		} as PipelineStreamEventType;
	} catch {
		return null;
	}
};
