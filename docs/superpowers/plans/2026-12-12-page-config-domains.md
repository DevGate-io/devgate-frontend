# PageConfig Domains Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Group `pageConfig` into nested domains while preserving every URL and migrating every call site.

**Architecture:** Replace the flat readonly object in `devgate-frontend/src/shared/config/page.config.ts` with nested readonly domains. Keep `base`, preserve every string/function value, and mechanically rename `pageConfig.*` references according to the approved mapping. No routes, aliases, or call-site behavior change.

**Tech Stack:** Next.js 16, React 19, TypeScript strict, Biome, pnpm. No test runner is configured.

**Spec:** `docs/superpowers/specs/2026-12-12-page-config-domains-design.md`

## Global Constraints

- Run all `pnpm` commands from `devgate-frontend/src`.
- TypeScript strict; keep `pageConfig` `as const`; keep every route function shaped `(id: string) => string`.
- Preserve every URL exactly; test functions with `sample-id`.
- Public `pageConfig` keys are renamed only according to the mapping; no backward-compatible aliases.
- Do not change Next.js routes in `app/`, actual URLs, runtime behavior, or unrelated files.
- FSD `shared/config`; naming remains `lowerCamelCase`; comments are English.
- Biome style: tabs, single quotes, trailing commas, semicolons; import sorting remains unchanged.
- No new dependencies.
- No test runner; verification uses TypeScript, Biome, build, source scans, and an output URL snapshot.

## Review Focus

- Conflicting current root keys `auth`, `catalog`, `teams`, `projects`, `templates`, `users`, `summaries`, `settings`, `admin` are renamed to `.login` / `.list` / `.home` or other mapped leaves, not accidentally left as strings.
- `pageConfig.base` stays `/`; `pageConfig.auth` becomes `pageConfig.auth.login`; `pageConfig.register` becomes `pageConfig.auth.register`.
- Catalog service routes preserve `/catalog`, `/catalog/new`, `/catalog/:id`, `/catalog/:id/edit`; `sample-id` verifies generated output.
- Teams, projects, templates, summaries, users, profile, onboarding, settings, and admin leaves all retain their previous values; `templateRun`, `organizationNew`, and `adminReadme` renames do not alter URLs.
- No stale flat keys, `pageConfig[...]`, `...pageConfig`, generated `.next` output, or documentation references to removed keys remain.
- Typecheck alone can miss string-key consumers, so source scans run in addition to `tsc`, Biome, and production build.

## Required Nested Interface

```ts
export const pageConfig = {
	base: '/',
	auth: {
		login: string,
		register: string,
	},
	onboarding: {
		setup: string,
		organization: string,
	},
	catalog: {
		list: string,
		newService: string,
		service: (id: string) => string,
		serviceEdit: (id: string) => string,
	},
	teams: {
		list: string,
		newTeam: string,
		team: (id: string) => string,
		teamEdit: (id: string) => string,
	},
	projects: {
		list: string,
		newProject: string,
		project: (id: string) => string,
		projectEdit: (id: string) => string,
	},
	templates: {
		list: string,
		newTemplate: string,
		template: (id: string) => string,
		templateEdit: (id: string) => string,
		templateRun: (id: string) => string,
	},
	users: {
		list: string,
		user: (id: string) => string,
		profile: string,
	},
	summaries: {
		list: string,
		newSummary: string,
		summary: (id: string) => string,
	},
	settings: {
		home: string,
		notifications: string,
		llm: string,
	},
	admin: {
		home: string,
		users: string,
		organization: string,
		organizationNew: string,
		integrations: string,
		audit: string,
		readme: string,
	},
} as const;
```

## Rename Mapping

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
- `pageConfig.base` unchanged.

---

### Task 1: Capture Baseline And Current Route Output

**Files:**
- Read: `devgate-frontend/src/shared/config/page.config.ts`
- Verify source scope: `devgate-frontend/src`
- Temporary output: `/tmp/opencode/page-config-before.json`
- Test: none; repository has no test runner

**Interfaces:**
- Consumes current flat `pageConfig`.
- Produces `/tmp/opencode/page-config-before.json`, a sorted JSON array of every rendered route with `sample-id`.
- Produces baseline check results for `pnpm lint`, `npx tsc --noEmit`, `pnpm build`.

- [ ] **Step 1: Run baseline checks**

Run from `devgate-frontend/src`:

```sh
pnpm lint
```

Expected: current baseline result recorded; any pre-existing failure is noted, not silently ignored.

```sh
npx tsc --noEmit
```

Expected: current baseline result recorded; any pre-existing error is noted, not silently ignored.

```sh
pnpm build
```

Expected: current baseline result recorded; any pre-existing failure is noted, not silently ignored.

- [ ] **Step 2: Verify current consumer inventory**

Run from `devgate-frontend/src`:

```sh
grep -RInE 'pageConfig\.[A-Za-z0-9_]+' app features shared views widgets proxy.ts --include='*.ts' --include='*.tsx'
```

Expected: inventory includes only currently supported keys; no failure output required yet.

```sh
grep -RInE 'pageConfig\s*\[' app features shared views widgets proxy.ts --include='*.ts' --include='*.tsx'
```

Expected: no output.

```sh
grep -RInE '\.\.\.pageConfig\b' app features shared views widgets proxy.ts --include='*.ts' --include='*.tsx'
```

Expected: no output.

- [ ] **Step 3: Snapshot all current outputs**

Compile only `shared/config/page.config.ts` to a temporary directory, then run:

```js
const fs = require('node:fs');
const { pageConfig } = require('/tmp/opencode/page-config-before/page.config.js');

function flatten(value, output = []) {
	if (typeof value === 'string') output.push(value);
	else if (typeof value === 'function') output.push(value('sample-id'));
	else if (value && typeof value === 'object') Object.values(value).forEach((item) => flatten(item, output));
	return output;
}

const routes = flatten(pageConfig).sort();
fs.writeFileSync('/tmp/opencode/page-config-before.json', `${JSON.stringify(routes, null, 2)}\n`);
```

Expected: `/tmp/opencode/page-config-before.json` contains one output per current key; functions are rendered with `sample-id`; no URL values are omitted.

---

### Task 2: Rebuild `pageConfig` Domains And Migrate All Consumers

**Files:**
- Modify: `devgate-frontend/src/shared/config/page.config.ts`
- Modify all 69 currently matching source files, including `proxy.ts`, listed below.
- Create/update implementation log after checks: `devgate-frontend/.claude/logs/2026-12-12-page-config-domains.md`

**Current matching source files (migrate `pageConfig` references only):**

- `devgate-frontend/src/app/(authorized)/admin/organization/new/page.tsx`
- `devgate-frontend/src/app/(authorized)/profile/notifications/page.tsx`
- `devgate-frontend/src/app/(authorized)/profile/page.tsx`
- `devgate-frontend/src/app/(authorized)/settings/page.tsx`
- `devgate-frontend/src/app/(authorized)/users/[id]/page.tsx`
- `devgate-frontend/src/app/(onboarding)/setup/organization/page.tsx`
- `devgate-frontend/src/features/auth-form/hooks/use-auth-form.ts`
- `devgate-frontend/src/features/organization-setup-gate/hooks/use-organization-setup-gate.ts`
- `devgate-frontend/src/features/organization-switcher/index.tsx`
- `devgate-frontend/src/features/project-pipelines/index.tsx`
- `devgate-frontend/src/features/register-form/hooks/use-register-form.ts`
- `devgate-frontend/src/proxy.ts`
- `devgate-frontend/src/shared/api/auth/logout.ts`
- `devgate-frontend/src/shared/api/interceptors/browser.ts`
- `devgate-frontend/src/shared/hooks/use-first-user-redirect.ts`
- `devgate-frontend/src/shared/hooks/use-session.ts`
- `devgate-frontend/src/views/admin-audit/lib/get-target-href.ts`
- `devgate-frontend/src/views/admin-audit/ui/audit-row/index.tsx`
- `devgate-frontend/src/views/admin/index.tsx`
- `devgate-frontend/src/views/admin-organization/index.tsx`
- `devgate-frontend/src/views/admin-users/ui/user-row/index.tsx`
- `devgate-frontend/src/views/catalog/ui/create-service-button/index.tsx`
- `devgate-frontend/src/views/catalog/ui/service-card/ui/service-card-header/index.tsx`
- `devgate-frontend/src/views/error/index.tsx`
- `devgate-frontend/src/views/home/ui/service-usage-item/index.tsx`
- `devgate-frontend/src/views/home/ui/top-services-panel/index.tsx`
- `devgate-frontend/src/views/organization-create/ui/form/index.tsx`
- `devgate-frontend/src/views/organization-setup/ui/form/index.tsx`
- `devgate-frontend/src/views/profile/ui/profile-header/ui/admin-actions/hooks/use-profile-admin-actions.ts`
- `devgate-frontend/src/views/profile/ui/profile-header/ui/notifications-link/index.tsx`
- `devgate-frontend/src/views/profile/ui/user-teams-panel/index.tsx`
- `devgate-frontend/src/views/project-detail/ui/project-header-section/hooks/use-project-header-section.ts`
- `devgate-frontend/src/views/project-detail/ui/project-services-list/index.tsx`
- `devgate-frontend/src/views/project-form/hooks/use-create-project-form.ts`
- `devgate-frontend/src/views/project-form/hooks/use-update-project-form.ts`
- `devgate-frontend/src/views/projects/hooks/use-project-card.ts`
- `devgate-frontend/src/views/projects/index.tsx`
- `devgate-frontend/src/views/projects/ui/project-card/index.tsx`
- `devgate-frontend/src/views/service-detail/ui/delete-service-button/hooks/use-delete-service.ts`
- `devgate-frontend/src/views/service-detail/ui/dependency-graph/hooks/use-graph-interactions.ts`
- `devgate-frontend/src/views/service-detail/ui/edit-service-link/index.tsx`
- `devgate-frontend/src/views/service-detail/ui/overview-tab/ui/service-tags-meta-panel/index.tsx`
- `devgate-frontend/src/views/service-form/hooks/use-create-service-form.ts`
- `devgate-frontend/src/views/service-form/hooks/use-update-service-form.ts`
- `devgate-frontend/src/views/settings/constants.ts`
- `devgate-frontend/src/views/summaries/index.tsx`
- `devgate-frontend/src/views/summaries/ui/summary-card/index.tsx`
- `devgate-frontend/src/views/summary-create/hooks/use-create-summary-form.ts`
- `devgate-frontend/src/views/team-detail/ui/member-list-item/index.tsx`
- `devgate-frontend/src/views/team-detail/ui/owned-services-list/index.tsx`
- `devgate-frontend/src/views/team-detail/ui/team-header-section/hooks/use-team-header-section.ts`
- `devgate-frontend/src/views/team-form/hooks/use-create-team-form.ts`
- `devgate-frontend/src/views/team-form/hooks/use-update-team-form.ts`
- `devgate-frontend/src/views/teams/hooks/use-team-card.ts`
- `devgate-frontend/src/views/teams/index.tsx`
- `devgate-frontend/src/views/teams/ui/team-card/index.tsx`
- `devgate-frontend/src/views/template-detail/ui/template-header-section/hooks/use-template-header-section.ts`
- `devgate-frontend/src/views/template-detail/ui/use-template-button/index.tsx`
- `devgate-frontend/src/views/template-form/hooks/use-create-template-form.ts`
- `devgate-frontend/src/views/template-form/hooks/use-update-template-form.ts`
- `devgate-frontend/src/views/template-run/hooks/use-template-run-form.ts`
- `devgate-frontend/src/views/templates/index.tsx`
- `devgate-frontend/src/views/templates/ui/template-card/index.tsx`
- `devgate-frontend/src/widgets/header/hooks/use-settings-link.ts`
- `devgate-frontend/src/widgets/header/ui/settings-link/index.tsx`
- `devgate-frontend/src/widgets/sidebar/constants.ts`
- `devgate-frontend/src/widgets/sidebar/lib/is-active.ts`
- `devgate-frontend/src/widgets/sidebar/ui/recently-viewed-section/index.tsx`
- `devgate-frontend/src/widgets/sidebar/ui/user-card/index.tsx`

**Interfaces:**
- Consumes `pageConfig.base` plus nested `auth`, `onboarding`, `catalog`, `teams`, `projects`, `templates`, `users`, `summaries`, `settings`, `admin`.
- Consumes exact key mapping in `## Rename Mapping`.
- Produces same rendered routes for every leaf; no consumer receives a nested object where it previously received a string.
- Produces no old flat key aliases.

- [ ] **Step 1: Replace `page.config.ts` with nested domains**

Modify `devgate-frontend/src/shared/config/page.config.ts`. Keep private `CATALOG`, `TEMPLATES`, `TEAMS`, `PROJECTS`, `SETTINGS`, `ADMIN`, `USERS`, `SUMMARIES`, `SETUP`. Keep `as const`. Use values from current file; do not alter leading `/`, trailing slash, `${...}` interpolation, or function output.

Exact value mapping:

- `base: '/'`
- `auth.login: '/auth'`; `auth.register: '/register'`
- `onboarding.setup: SETUP`; `onboarding.organization: \`${SETUP}/organization\``
- `catalog.list: CATALOG`; `catalog.newService: \`${CATALOG}/new\``; `catalog.service(id): \`${CATALOG}/${id}\``; `catalog.serviceEdit(id): \`${CATALOG}/${id}/edit\``
- `teams.list: TEAMS`; `teams.newTeam: \`${TEAMS}/new\``; `teams.team(id): \`${TEAMS}/${id}\``; `teams.teamEdit(id): \`${TEAMS}/${id}/edit\``
- `projects.list: PROJECTS`; `projects.newProject: \`${PROJECTS}/new\``; `projects.project(id): \`${PROJECTS}/${id}\``; `projects.projectEdit(id): \`${PROJECTS}/${id}/edit\``
- `templates.list: TEMPLATES`; `templates.newTemplate: \`${TEMPLATES}/new\``; `templates.template(id): \`${TEMPLATES}/${id}\``; `templates.templateEdit(id): \`${TEMPLATES}/${id}/edit\``; `templates.templateRun(id): \`${TEMPLATES}/${id}/run\``
- `users.list: USERS`; `users.user(id): \`${USERS}/${id}\``; `users.profile: '/profile'`
- `summaries.list: SUMMARIES`; `summaries.newSummary: \`${SUMMARIES}/new\``; `summaries.summary(id): \`${SUMMARIES}/${id}\``
- `settings.home: SETTINGS`; `settings.notifications: \`${SETTINGS}/notifications\``; `settings.llm: \`${SETTINGS}/llm\``
- `admin.home: ADMIN`; `admin.users: \`${ADMIN}/users\``; `admin.organization: \`${ADMIN}/organization\``; `admin.organizationNew: \`${ADMIN}/organization/new\``; `admin.integrations: \`${ADMIN}/integrations\``; `admin.audit: \`${ADMIN}/audit\``; `admin.readme: \`${ADMIN}/readme\``

- [ ] **Step 2: Apply explicit renames to all matching consumers**

Apply only property-path replacements from `## Rename Mapping`, longest-first, to `.ts` / `.tsx` source files. Do not rename inside actual URL strings. Do not touch generated `.next`, `node_modules`, build output, lockfiles, or unrelated files. `pageConfig.base` remains unchanged.

- [ ] **Step 3: Verify no stale keys or unsupported dynamic access remain**

Run from `devgate-frontend/src`. Each `grep` command must produce no output.

```sh
grep -RInE 'pageConfig\s*\[' app features shared views widgets proxy.ts --include='*.ts' --include='*.tsx'
```

```sh
grep -RInE '\.\.\.pageConfig\b' app features shared views widgets proxy.ts --include='*.ts' --include='*.tsx'
```

```sh
grep -RInP 'pageConfig\.(auth|register|setup|setupOrganization|catalog|newService|service|serviceEdit|teams|newTeam|team|teamEdit|projects|newProject|project|projectEdit|templates|newTemplate|template|templateEdit|templateRun|users|user|profile|summaries|newSummary|summary|settings|settingsNotifications|settingsLlm|admin|adminUsers|adminOrganization|adminOrganizationNew|adminIntegrations|adminAudit|adminReadme)(?![A-Za-z0-9_.])' app features shared views widgets proxy.ts --include='*.ts' --include='*.tsx'
```

Expected for stale-key scan: no output. Note `pageConfig.auth.login`, `pageConfig.catalog.list`, `pageConfig.teams.list`, `pageConfig.projects.list`, `pageConfig.templates.list`, `pageConfig.users.list`, `pageConfig.summaries.list`, `pageConfig.settings.home`, and `pageConfig.admin.home` are valid because the next character is `.`.

Also scan the repository source for removed key references outside `src/`, excluding `.next` and `node_modules`, and update only references to `pageConfig`, not unrelated identifiers.

- [ ] **Step 4: Prove rendered URL output is unchanged**

Repeat the temporary compile + snapshot from Task 1 for the modified `page.config.ts`, writing `/tmp/opencode/page-config-after.json`. The snapshot command must call `flatten(pageConfig)`, render functions with `sample-id`, sort output, and write JSON.

Run:

```sh
diff -u /tmp/opencode/page-config-before.json /tmp/opencode/page-config-after.json
```

Expected: no output; sorted rendered routes are byte-for-byte identical. Separately verify the leaf count is unchanged and no key was added or dropped.

- [ ] **Step 5: Run formatting, static analysis, and production build**

Run from `devgate-frontend/src`:

```sh
pnpm exec biome check --write shared/config/page.config.ts
```

Expected: Biome reports fixes only for changed file; inspect the resulting diff. Prefer `pnpm format` only if repository-wide formatting is explicitly acceptable; otherwise restrict formatting to changed files.

```sh
pnpm lint
```

Expected: PASS, or only pre-existing baseline failures recorded in Task 1; no new failures.

```sh
npx tsc --noEmit
```

Expected: PASS, or only pre-existing baseline errors recorded in Task 1; no new errors.

```sh
pnpm build
```

Expected: production build PASS, or only pre-existing baseline failure recorded in Task 1; no new route or type failures.

- [ ] **Step 6: Review scope and write implementation log**

Inspect changed files and confirm no actual route, `app/`, `.next`, generated output, lockfile, dependency, or unrelated source changed. Confirm every original key in `## Rename Mapping` was migrated exactly once in the config and all consumers.

Create `devgate-frontend/.claude/logs/2026-12-12-page-config-domains.md` with:

```md
## Summary

- Reorganized `pageConfig` into nested domains.
- Migrated call sites using approved key mapping.
- Verified rendered URL snapshot unchanged, no stale keys, `pnpm lint`, `npx tsc --noEmit`, `pnpm build`.
- Note any pre-existing check failures separately.
```

## Self-Review

**Spec coverage:** Nested domains, complete key preservation, call-site migration, URL preservation, no aliases/routes changes, verification, project style, and implementation log are covered. The design's `profile`, `register`, `setup`, settings, admin, catalog, teams, projects, templates, summaries, and users mappings are included.

**Step scan:** Every step has an exact checkable result. The mechanical rename uses an explicit mapping and longest-first replacement. No TODOs or open naming choices remain.

**Type consistency:** `pageConfig.catalog.list`, `pageConfig.catalog.service`, `pageConfig.catalog.serviceEdit`, `pageConfig.teams.list`, `pageConfig.teams.team`, `pageConfig.teams.teamEdit`, `pageConfig.projects.list`, `pageConfig.projects.project`, `pageConfig.projects.projectEdit`, `pageConfig.templates.list`, `pageConfig.templates.template`, `pageConfig.templates.templateEdit`, `pageConfig.templates.templateRun`, `pageConfig.users.list`, `pageConfig.users.user`, `pageConfig.summaries.list`, `pageConfig.summaries.summary`, `pageConfig.settings.home`, `pageConfig.settings.notifications`, `pageConfig.settings.llm`, `pageConfig.admin.home`, `pageConfig.admin.users`, `pageConfig.admin.organization`, `pageConfig.admin.organizationNew`, `pageConfig.admin.integrations`, `pageConfig.admin.audit`, `pageConfig.admin.readme`, `pageConfig.auth.login`, `pageConfig.auth.register`, `pageConfig.onboarding.setup`, and `pageConfig.onboarding.organization` match the required nested interface and rename mapping.

**Review Focus:** Each listed failure mode has an explicit source scan, output snapshot, typecheck, build check, or scope check.

**Proportion:** Plan is a mechanical rename with exact mapping and verification; no implementation code is prescribed beyond required values and checks.
