export const ADMIN_README_LABELS = {
	title: 'Документация',
	description:
		'Шаблоны README, LLM-провайдеры и журнал push-событий документации.',
	tabs: {
		templates: 'Шаблоны',
		providers: 'LLM-провайдеры',
		pushEvents: 'Push-события',
	},
	templates: {
		title: 'Шаблоны README',
		description:
			'Jinja2-шаблоны с маркерами для LLM. Встроенный шаблон используется, если свой не выбран.',
		add: 'Добавить шаблон',
		emptyTitle: 'Шаблонов пока нет',
		emptyDescription:
			'Добавьте шаблон, чтобы управлять структурой README. Без него используется встроенный.',
		defaultBadge: 'По умолчанию',
		inactiveBadge: 'Неактивен',
		sections: 'Обязательные секции',
		language: 'Язык',
		updated: 'Обновлён',
	},
	templateForm: {
		createTitle: 'Новый шаблон',
		editTitle: 'Изменить шаблон',
		name: 'Название',
		nameRequired: 'Введите название',
		description: 'Описание',
		content: 'Содержимое Jinja2',
		contentRequired: 'Введите содержимое шаблона',
		sections: 'Обязательные секции',
		language: 'Язык',
		default: 'Использовать по умолчанию',
		active: 'Активен',
	},
	providers: {
		title: 'LLM-провайдеры',
		description:
			'Подключения к Ollama и OpenAI-совместимым API. Ключи хранятся в зашифрованном виде.',
		add: 'Добавить провайдера',
		emptyTitle: 'Провайдеров пока нет',
		emptyDescription:
			'Добавьте провайдера или используйте конфигурацию из переменных окружения.',
		defaultBadge: 'По умолчанию',
		inactiveBadge: 'Неактивен',
		keyConfigured: 'Ключ задан',
		keyMissing: 'Без ключа',
		test: 'Проверить',
		testOkTitle: 'Провайдер доступен',
		testFailTitle: 'Провайдер недоступен',
	},
	providerForm: {
		createTitle: 'Новый провайдер',
		editTitle: 'Изменить провайдера',
		name: 'Название',
		nameRequired: 'Введите название',
		kind: 'Тип',
		baseUrl: 'Base URL',
		baseUrlRequired: 'Введите Base URL',
		model: 'Модель',
		modelRequired: 'Введите модель',
		apiKey: 'API-ключ',
		apiKeyHint:
			'Оставьте пустым, чтобы не менять сохранённый ключ. Для Ollama ключ не нужен.',
		clearApiKey: 'Удалить сохранённый ключ',
		default: 'Использовать по умолчанию',
		active: 'Активен',
	},
	pushEvents: {
		title: 'Push-события',
		description:
			'Последние webhook-события и результат их обработки readme-сервисом.',
		emptyTitle: 'Push-событий пока нет',
		emptyDescription:
			'События появятся после настройки webhook в integration-service.',
		repo: 'Репозиторий',
		branch: 'Ветка',
		delivery: 'Delivery',
		received: 'Получено',
		targets: 'Обработка',
		noTargets: 'Нет настроенных сервисов',
		targetStatus: {
			queued: 'В очереди',
			done: 'Готово',
			skipped: 'Пропущено',
			failed: 'Ошибка',
		} as Record<string, string>,
	},
	common: {
		cancel: 'Отмена',
		create: 'Создать',
		save: 'Сохранить',
		delete: 'Удалить',
		edit: 'Изменить',
		close: 'Закрыть',
		errorTitle: 'Не удалось выполнить операцию',
		errorMessage: 'Попробуйте ещё раз через несколько секунд.',
		loading: 'Загружаем данные…',
		deleteConfirm: 'Удалить без возможности восстановления?',
		adminOnlyTitle: 'Недостаточно прав',
		adminOnlyDescription: 'Раздел доступен только администраторам.',
	},
} as const;

export const README_TEMPLATE_DEFAULT_CONTENT = `# {{ facts.name }}

{{ facts.description or "Описание проекта пока не заполнено." }}

## О проекте

{{ fill("2–4 предложения: какую задачу решает сервис и для кого.") }}

## Быстрый старт

\`\`\`bash
{{ facts.install_command or "# Установка зависимостей" }}
{{ facts.run_command or "# Запуск сервиса" }}
\`\`\`

## Конфигурация

{{ render_env(facts.env_keys) }}
`;
