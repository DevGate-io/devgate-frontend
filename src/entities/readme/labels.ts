import type {
	ReadmeCommitMode,
	ReadmeCommitStatus,
	ReadmeGenerationStatus,
	ReadmeProviderKind,
	ReadmeReviewStatus,
	ReadmeTriggerMode,
} from '@/entities/readme';

export const README_STATUS_LABEL: Record<ReadmeGenerationStatus, string> = {
	queued: 'В очереди',
	running: 'Выполняется',
	succeeded: 'Готово',
	failed: 'Ошибка',
	skipped: 'Пропущено',
	cancelled: 'Отменена',
};

export const README_STATUS_COLOR: Record<ReadmeGenerationStatus, string> = {
	queued: 'gray',
	running: 'sky',
	succeeded: 'mint',
	failed: 'danger',
	skipped: 'yellow',
	cancelled: 'gray',
};

export const README_COMMIT_STATUS_LABEL: Record<ReadmeCommitStatus, string> = {
	none: 'Без коммита',
	pending: 'Коммитится',
	committed: 'Закоммичен',
	failed: 'Ошибка коммита',
	skipped: 'Коммит пропущен',
};

export const README_REVIEW_STATUS_LABEL: Record<ReadmeReviewStatus, string> = {
	none: 'Без ревью',
	pending: 'На ревью',
	approved: 'Одобрено',
	rejected: 'Отклонено',
	superseded: 'Устарело',
};

export const README_REVIEW_STATUS_COLOR: Record<ReadmeReviewStatus, string> = {
	none: 'gray',
	pending: 'yellow',
	approved: 'mint',
	rejected: 'danger',
	superseded: 'gray',
};

export const README_TRIGGER_LABEL: Record<string, string> = {
	manual: 'Вручную',
	push: 'Push',
	retry: 'Retry',
};

export const README_TRIGGER_MODE_LABEL: Record<ReadmeTriggerMode, string> = {
	every_push: 'Каждый push',
	relevant_changes: 'Значимые изменения',
	manual: 'Только вручную',
};

export const README_COMMIT_MODE_LABEL: Record<ReadmeCommitMode, string> = {
	direct: 'Прямой коммит',
	pull_request: 'Pull request (Phase 2)',
};

export const README_PROVIDER_KIND_LABEL: Record<ReadmeProviderKind, string> = {
	ollama: 'Ollama',
	openai: 'OpenAI-compatible',
	anthropic: 'Anthropic',
};

export const README_SKIP_REASON_LABEL: Record<string, string> = {
	no_changes: 'Содержимое не изменилось',
	superseded: 'Вытеснено новым push',
	stale_settings: 'Настройки изменились во время генерации',
	disabled: 'Автогенерация выключена',
	other_branch: 'Другая ветка',
	manual_only: 'Ручной режим',
	no_relevant_changes: 'Нет значимых изменений',
	cooldown: 'Cooldown',
	bot_commit: 'Коммит DevGate',
	bot_actor: 'Автор — бот',
	own_commit: 'Собственный коммит',
	branch_deleted: 'Ветка удалена',
	commit_mode_not_supported: 'Режим коммита пока не поддерживается',
	generation_in_progress: 'Генерация уже выполняется',
	repository_not_configured: 'Репозиторий не настроен',
	branch_not_configured: 'Ветка не настроена',
	branch_changed: 'Ветка изменилась',
	settings_not_found: 'Настройки не найдены',
	provider_not_configured: 'LLM-провайдер не настроен',
	model_not_configured: 'Модель отсутствует в списке провайдера',
	provider_not_found: 'LLM-провайдер не найден',
	provider_key_invalid: 'Неверный ключ LLM-провайдера',
	template_not_found: 'Шаблон не найден',
	template_render_failed: 'Ошибка рендера шаблона',
	generation_locked: 'Генерация заблокирована',
	generation_failed: 'Генерация завершилась ошибкой',
	generation_has_no_content: 'Нет содержимого для коммита',
	generation_not_ready: 'Генерация ещё не готова к ревью',
	generation_not_retryable: 'Генерацию нельзя повторить',
	generation_superseded: 'Генерация устарела',
	commit_in_progress: 'Коммит уже выполняется',
	review_required: 'Сначала одобрите README на ревью',
	already_committed: 'Уже закоммичено',
	validation_failed: 'Markdown не прошёл валидацию',
	llm_failed: 'Ошибка LLM',
	context_failed: 'Не удалось собрать контекст',
	task_publish_failed: 'Не удалось поставить задачу',
};

export const README_EVENT_CODE_LABEL: Record<string, string> = {
	task_published: 'Задача поставлена в очередь',
	task_publish_failed: 'Не удалось поставить задачу в очередь',
	worker_started: 'Воркер начал выполнение',
	lock_busy: 'Генерация уже выполняется, ожидание повтора',
	stage_started: 'Этап запущен',
	stage_finished: 'Этап завершён',
	stage_failed: 'Ошибка этапа',
	succeeded: 'Генерация завершена',
	skipped: 'Генерация пропущена',
	failed: 'Генерация завершилась ошибкой',
	cancelled: 'Генерация отменена',
	review_requested: 'README отправлен на ревью',
	review_approved: 'Ревью одобрено',
	review_rejected: 'Ревью отклонено',
	content_edited: 'Содержимое отредактировано',
	commit_started: 'Коммит начат',
	committed: 'README закоммичен',
	commit_failed: 'Ошибка коммита',
	commit_skipped: 'Коммит пропущен',
};

export const README_EVENT_STAGE_LABEL: Record<string, string> = {
	context: 'Сбор контекста',
	compose: 'Генерация текста',
	finalize: 'Финализация',
	commit: 'Коммит',
};
