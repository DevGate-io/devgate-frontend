import { SummaryStatus, SummaryTargetType } from '@/entities/summary';

export const SUMMARY_TARGET_TYPE_LABEL: Record<SummaryTargetType, string> = {
	[SummaryTargetType.PLATFORM]: 'Платформа',
	[SummaryTargetType.SERVICE]: 'Сервис',
	[SummaryTargetType.TEAM]: 'Команда',
	[SummaryTargetType.PROJECT]: 'Проект',
};

export const SUMMARY_STATUS_LABEL: Record<SummaryStatus, string> = {
	[SummaryStatus.PENDING]: 'Ожидает',
	[SummaryStatus.RUNNING]: 'Генерируется',
	[SummaryStatus.DONE]: 'Готово',
	[SummaryStatus.EMPTY]: 'Нет данных',
	[SummaryStatus.FAILED]: 'Ошибка',
};

export const SUMMARY_STATUS_COLOR: Record<SummaryStatus, string> = {
	[SummaryStatus.PENDING]: 'gray',
	[SummaryStatus.RUNNING]: 'sky',
	[SummaryStatus.DONE]: 'mint',
	[SummaryStatus.EMPTY]: 'gray',
	[SummaryStatus.FAILED]: 'danger',
};
