import { PipelineConclusion } from '@/entities/pipeline';

export const PROJECT_PIPELINES_LABELS = {
	noIntegrationTitle: 'Нет подключения к системе контроля версий',
	noIntegrationDescription:
		'Чтобы видеть запуски пайплайнов, подключите GitHub- или GitLab-интеграцию в разделе «Интеграции».',
	noReposTitle: 'Репозитории не найдены',
	noReposDescription:
		'У сервисов проекта не указан репозиторий на GitHub или GitLab — добавьте ссылку в карточку сервиса.',
	noReposCta: 'Перейти в каталог',
	noRunsTitle: 'Запусков пока нет',
	noRunsDescription:
		'В репозиториях проекта ещё не было запусков GitHub Actions.',
	runsErrorTitle: 'Не удалось загрузить запуски',
	runSelectLabel: 'Запуск',
	runSelectPlaceholder: 'Выберите запуск',
	viewOnGithub: 'Открыть в GitHub',
	branchLabel: 'Ветка',
	commitLabel: 'Коммит',
	eventLabel: 'Событие',
	updatedAtLabel: 'Обновлён',
	jobsTitle: 'Задачи',
	noJobs: 'У запуска нет задач.',
	logTitle: 'Лог задачи',
	noLog: 'У задачи нет вывода лога.',
	loadingLog: 'Загружаем лог…',
	streamError:
		'Не удалось получать логи пайплайна. Проверьте соединение и попробуйте ещё раз.',
	streamConnecting: 'Подключение к потоку логов…',
	streamDone: 'Запуск завершён.',
	logLineLabel: 'строк',
} as const;

export const PIPELINE_RUN_STATUS_LABEL: Record<string, string> = {
	queued: 'в очереди',
	in_progress: 'выполняется',
	waiting: 'ожидание',
	pending: 'ожидание',
	requested: 'ожидание',
	completed: 'завершён',
};

export const PIPELINE_CONCLUSION_LABEL: Record<string, string> = {
	[PipelineConclusion.SUCCESS]: 'успешно',
	[PipelineConclusion.FAILURE]: 'сбой',
	[PipelineConclusion.CANCELLED]: 'отменён',
	[PipelineConclusion.SKIPPED]: 'пропущен',
	[PipelineConclusion.NEUTRAL]: 'нейтрально',
	[PipelineConclusion.TIMED_OUT]: 'таймаут',
	[PipelineConclusion.ACTION_REQUIRED]: 'требует действия',
	[PipelineConclusion.STARTUP_FAILURE]: 'ошибка запуска',
	[PipelineConclusion.STALE]: 'устарел',
};

export const PIPELINE_EVENT_LABEL: Record<string, string> = {
	push: 'push',
	pull_request: 'pull request',
	workflow_dispatch: 'вручную',
	schedule: 'по расписанию',
	repository_dispatch: 'repository dispatch',
	fork: 'fork',
	merge_group: 'merge group',
	web: 'вручную',
	api: 'API',
	pipeline: 'pipeline',
	merge_request_event: 'merge request',
	external_pull_request_event: 'pull request',
};

export const PIPELINE_ACTIVE_RUN_STATUSES = [
	'queued',
	'in_progress',
	'waiting',
	'pending',
	'requested',
] as const;

export const PIPELINE_ACTIVE_JOB_STATUSES = [
	'queued',
	'in_progress',
	'waiting',
] as const;

export const PIPELINE_STATUS_BADGE_COLOR: Record<string, string> = {
	queued: 'gray',
	in_progress: 'lavender',
	waiting: 'gray',
	pending: 'gray',
	requested: 'gray',
	completed: 'mint',
	[PipelineConclusion.SUCCESS]: 'mint',
	[PipelineConclusion.FAILURE]: 'danger',
	[PipelineConclusion.CANCELLED]: 'gray',
	[PipelineConclusion.SKIPPED]: 'gray',
	[PipelineConclusion.NEUTRAL]: 'gray',
	[PipelineConclusion.TIMED_OUT]: 'peach',
	[PipelineConclusion.ACTION_REQUIRED]: 'peach',
	[PipelineConclusion.STARTUP_FAILURE]: 'danger',
	[PipelineConclusion.STALE]: 'gray',
};
