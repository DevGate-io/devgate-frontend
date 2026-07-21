export const PROJECT_DETAIL_LABELS = {
	slug: 'slug',
	team: 'команда',
	createdAt: 'создан',
	updatedAt: 'обновлён',
	editProject: 'Редактировать',
	deleteProject: 'Удалить проект',
	deleteConfirmTitle: 'Удаление проекта',
	deleteConfirmMessage:
		'Вы уверены, что хотите удалить проект «{name}»? Это действие нельзя отменить.',
	deleteSuccessTitle: 'Проект удалён',
	deleteSuccessMessage: 'Проект удалён из каталога.',
	deleteErrorTitle: 'Не удалось удалить проект',
	deleteError: 'Попробуйте ещё раз.',
	cancel: 'Отмена',
	confirmDelete: 'Удалить',

	tabOverview: 'Обзор',
	tabRepositories: 'Репозитории',
	tabMetrics: 'Метрики',
	tabPipelines: 'Пайплайны',

	servicesTitle: 'Сервисы проекта',
	servicesEmpty: 'В проекте пока нет зарегистрированных сервисов.',
	openService: 'Открыть сервис',
	openRepo: 'Репозиторий',

	metricsEmpty: 'У проекта пока нет сервисов в каталоге.',

	pipelinesTitle: 'Пайплайны',
	pipelinesEmpty:
		'Realtime-данные по пайплайнам ещё не подключены. Раздел появится, когда источник данных будет выбран.',
} as const;

export const PROJECT_DETAIL_TABS = {
	overview: 'overview',
	repositories: 'repositories',
	metrics: 'metrics',
	pipelines: 'pipelines',
} as const;
