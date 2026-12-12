import type { PipelineStepType } from '@/entities/pipeline';
import css from './index.module.css';

export const getStepTone = (step: PipelineStepType): string => {
	if (step.conclusion === 'failure') {
		return css.toneFailure;
	}

	if (step.status === 'in_progress') {
		return css.toneProgress;
	}

	if (step.status === 'completed') {
		return css.toneSuccess;
	}

	return css.toneIdle;
};
