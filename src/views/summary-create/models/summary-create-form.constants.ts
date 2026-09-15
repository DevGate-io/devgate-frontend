import { SummaryTargetType } from '@/entities/summary';
import { SUMMARY_TARGET_TYPE_LABEL } from '@/entities/summary/labels';
import type { SummaryCreateFormStateType } from '@/views/summary-create/types';

export const SUMMARY_CREATE_FORM_DEFAULT_STATE: SummaryCreateFormStateType = {
	targetType: null,
	targetId: '',
	periodStart: '',
	periodEnd: '',
};

export const SUMMARY_TARGET_TYPE_OPTIONS = Object.values(SummaryTargetType).map(
	(value) => ({
		value,
		label: SUMMARY_TARGET_TYPE_LABEL[value],
	}),
);

export const SUMMARY_CREATE_FORM_VALIDATORS = {
	targetType: {
		check: (value: SummaryTargetType | null) =>
			value === null ? 'Выберите тип объекта' : null,
	},
	targetId: {
		check: (value: string, state: SummaryCreateFormStateType) =>
			state.targetType !== null &&
			state.targetType !== SummaryTargetType.PLATFORM &&
			value.trim().length === 0
				? 'Выберите объект'
				: null,
	},
};
