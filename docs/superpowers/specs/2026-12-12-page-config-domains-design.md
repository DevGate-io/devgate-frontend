# Группировка `pageConfig` по доменам

## Цель

Реорганизовать `devgate-frontend/src/shared/config/page.config.ts` во вложенные доменные namespaces и перевести все call sites. URL-маршруты, сигнатуры функций и `as const` сохраняются.

## Goals

- Домены: `auth`, `onboarding`, `catalog`, `teams`, `projects`, `templates`, `users`, `summaries`, `settings`, `admin`.
- Корневой `base` остаётся без изменений.
- Все существующие страницы переносятся без потерь.
- Старые плоские ключи `pageConfig.*` заменяются на новые вложенные ключи.
- Проверить отсутствие оставшихся ссылок на старые ключи.

## Non-goals

- Новые страницы и маршруты.
- Изменение структуры Next.js `app/`.
- Изменение URL.
- Backward-compatible aliases.
- Правки API-слоя и поведения приложения.

## Constraints

- FSD `shared/config`.
- TypeScript strict, `as const`.
- Свойства и вложенные ключи — `lowerCamelCase`.
- Комментарии — English.
- Табы, Biome, стиль проекта.

## Approaches

1. **Только перегруппировать исходник.** Сохранить плоский API, переставить поля и добавить блоки. Не даёт вложенных доменов.
2. **Доменные объекты + spread.** Разбить источник на `CATALOG_PAGES`, `TEAM_PAGES` и другие константы, затем собрать плоский `pageConfig`. API сохраняется, домены только в исходнике.
3. **Вложенные домены.** Сделать `pageConfig.<domain>.*`, мигрировать call sites. **Выбран.**

## Mapping

- `pageConfig.auth` → `pageConfig.auth.login`
- `pageConfig.register` → `pageConfig.auth.register`
- `pageConfig.setup` → `pageConfig.onboarding.setup`
- `pageConfig.setupOrganization` → `pageConfig.onboarding.organization`
- `pageConfig.catalog` → `pageConfig.catalog.list`
- `pageConfig.newService` → `pageConfig.catalog.newService`
- `pageConfig.service` → `pageConfig.catalog.service`
- `pageConfig.serviceEdit` → `pageConfig.catalog.serviceEdit`
- `pageConfig.teams` → `pageConfig.teams.list`
- `pageConfig.newTeam` → `pageConfig.teams.newTeam`
- `pageConfig.team` → `pageConfig.teams.team`
- `pageConfig.teamEdit` → `pageConfig.teams.teamEdit`
- `pageConfig.projects` → `pageConfig.projects.list`
- `pageConfig.newProject` → `pageConfig.projects.newProject`
- `pageConfig.project` → `pageConfig.projects.project`
- `pageConfig.projectEdit` → `pageConfig.projects.projectEdit`
- `pageConfig.templates` → `pageConfig.templates.list`
- `pageConfig.newTemplate` → `pageConfig.templates.newTemplate`
- `pageConfig.template` → `pageConfig.templates.template`
- `pageConfig.templateEdit` → `pageConfig.templates.templateEdit`
- `pageConfig.templateRun` → `pageConfig.templates.templateRun`
- `pageConfig.users` → `pageConfig.users.list`
- `pageConfig.user` → `pageConfig.users.user`
- `pageConfig.profile` → `pageConfig.users.profile`
- `pageConfig.summaries` → `pageConfig.summaries.list`
- `pageConfig.newSummary` → `pageConfig.summaries.newSummary`
- `pageConfig.summary` → `pageConfig.summaries.summary`
- `pageConfig.settings` → `pageConfig.settings.home`
- `pageConfig.settingsNotifications` → `pageConfig.settings.notifications`
- `pageConfig.settingsLlm` → `pageConfig.settings.llm`
- `pageConfig.admin` → `pageConfig.admin.home`
- `pageConfig.adminUsers` → `pageConfig.admin.users`
- `pageConfig.adminOrganization` → `pageConfig.admin.organization`
- `pageConfig.adminOrganizationNew` → `pageConfig.admin.organizationNew`
- `pageConfig.adminIntegrations` → `pageConfig.admin.integrations`
- `pageConfig.adminAudit` → `pageConfig.admin.audit`
- `pageConfig.adminReadme` → `pageConfig.admin.readme`

## Verification

Из `devgate-frontend/src` запустить:

```sh
pnpm lint
npx tsc --noEmit
pnpm build
```

Дополнительно проверить, что не осталось обращений к старым плоским ключам.
