# Подсветка изменений README — план реализации

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Показать в карточке генерации README unified diff с подсветкой добавленных и удалённых строк вместо сырого monospace-текста.

**Architecture:** Чистый парсер unified diff в `shared/ui/diff-view` превращает `generation.diff` в строки с типами и номерами, компонент `DiffView` рендерит их с цветами и сводкой `+N / -M`, модалка детали генерации использует компонент вместо `<pre>`.

**Tech Stack:** Next.js 16, React 19, Mantine v8, CSS Modules, TypeScript, `clsx`.

**Spec:** `docs/superpowers/specs/2026-12-12-readme-diff-highlight-design.md`

## Global Constraints

- Только фронтенд: бэкенд, API и DTO не меняются; `generation.diff` уже приходит.
- Новые зависимости не добавляем.
- CSS только Modules, только логические свойства; цвета — `light-dark()` + токены `--mantine-color-*` / `--devgate-*`; без хардкода цветов.
- UI-тексты — в `constants.ts`; компонент >80 строк JSX или 3+ блоков — декомпозировать.
- Тест-раннера в проекте нет: парсер проверяется временным скриптом в `/tmp` (в репозиторий не коммитится); общие проверки — `npx tsc --noEmit`, `pnpm lint`, `pnpm build` (запускать из `devgate-frontend/src`).
- В рабочем дереве есть незакоммиченные изменения пользователя: `git add` только перечисленных в задаче файлов, никогда `git add -A`/`git add .`.
- Коммиты — Conventional Commits, тип строчными, subject по-русски, без footer'ов. Push — только после явного вопроса.

## Review Focus

- Удаляемая строка, начинающаяся с `--- ` или `+++ ` внутри хунка, не должна приниматься за заголовок файла (тест в Task 2).
- Новый файл (`--- /dev/null`, `@@ -0,0 +1,N @@`): все строки `add`, `oldLine` пустые, `removed = 0` (тест в Task 2).
- Пустой diff: компонент ничего не рендерит, модалка оставляет сообщение «Diff пуст…» (Task 2 + guard в Task 4).
- Diff, обрезанный бэкендом до 50 000 символов: последняя неполная строка парсится и рендерится (тест в Task 2).
- Заголовок хунка без счётчиков (`@@ -1 +1 @@`): номера строк всё равно извлекаются (тест в Task 2).

---

### Task 1: Зафиксировать дизайн и план

**Files:**
- Commit: `docs/superpowers/specs/2026-12-12-readme-diff-highlight-design.md`
- Commit: `docs/superpowers/plans/2026-12-12-readme-diff-highlight.md`

**Interfaces:**
- Consumes: одобренный дизайн из чата.
- Produces: закоммиченные спека и план; все последующие коммиты ссылаются на этот план.

- [ ] **Step 1: Закоммитить документы**

```bash
cd /home/progger/Projects/pets/devgate/devgate-frontend
git add docs/superpowers/specs/2026-12-12-readme-diff-highlight-design.md \
        docs/superpowers/plans/2026-12-12-readme-diff-highlight.md
git commit -m "docs: добавить дизайн и план подсветки изменений README"
```

Expected: коммит создан, чужие изменения не попали (`git status` показывает их как прежде).

---

### Task 2: Парсер unified diff

**Files:**
- Create: `src/shared/ui/diff-view/parse-unified-diff.ts`
- Test (временный, не коммитится): `/tmp/opencode/readme-diff-check/check.cjs`

**Interfaces:**
- Consumes: строку `generation.diff` (unified diff от `difflib`).
- Produces:
  - `type DiffLineKind = 'file' | 'hunk' | 'add' | 'del' | 'context' | 'meta'`
  - `type DiffLineType = { kind: DiffLineKind; text: string; oldLine: number | null; newLine: number | null }`
  - `type ParsedDiffType = { lines: DiffLineType[]; added: number; removed: number }`
  - `const parseUnifiedDiff: (diff: string) => ParsedDiffType`

- [ ] **Step 1: Написать проверочный скрипт (сначала падающий)**

Создать `/tmp/opencode/readme-diff-check/check.cjs`:

```js
const assert = require('node:assert/strict');
const { parseUnifiedDiff } = require('/tmp/opencode/readme-diff-check/out/parse-unified-diff.js');

assert.deepEqual(parseUnifiedDiff(''), { lines: [], added: 0, removed: 0 });

const edit = [
	'--- a/README.md',
	'+++ b/README.md',
	'@@ -1,3 +1,4 @@',
	' # Title',
	'-old line',
	'+new line',
	'+extra',
	' ## Next',
].join('\n');
const parsedEdit = parseUnifiedDiff(edit);
assert.deepEqual(
	parsedEdit.lines.map((line) => line.kind),
	['file', 'file', 'hunk', 'context', 'del', 'add', 'add', 'context'],
);
assert.deepEqual(
	parsedEdit.lines.map((line) => [line.oldLine, line.newLine]),
	[
		[null, null],
		[null, null],
		[null, null],
		[1, 1],
		[2, null],
		[null, 2],
		[null, 3],
		[3, 4],
	],
);
assert.equal(parsedEdit.added, 2);
assert.equal(parsedEdit.removed, 1);
assert.equal(parsedEdit.lines[4].text, 'old line');
assert.equal(parsedEdit.lines[6].text, 'extra');

const noCounts = parseUnifiedDiff(
	['--- a/README.md', '+++ b/README.md', '@@ -1 +1 @@', '-a', '+b'].join('\n'),
);
assert.equal(noCounts.lines[3].oldLine, 1);
assert.equal(noCounts.lines[4].newLine, 1);

const newFile = parseUnifiedDiff(
	[
		'--- /dev/null',
		'+++ b/README.md',
		'@@ -0,0 +1,2 @@',
		'+# Hello',
		'+World',
	].join('\n'),
);
assert.equal(newFile.added, 2);
assert.equal(newFile.removed, 0);
assert.deepEqual(
	newFile.lines.slice(3).map((line) => [line.kind, line.oldLine, line.newLine]),
	[
		['add', null, 1],
		['add', null, 2],
	],
);

const headerLikeDeletion = parseUnifiedDiff(
	['--- a/README.md', '+++ b/README.md', '@@ -1,2 +1,1 @@', '--- foo', ' keep'].join('\n'),
);
assert.equal(headerLikeDeletion.lines[3].kind, 'del');
assert.equal(headerLikeDeletion.lines[3].text, '-- foo');
assert.equal(headerLikeDeletion.removed, 1);

const meta = parseUnifiedDiff(
	[
		'--- a/README.md',
		'+++ b/README.md',
		'@@ -1 +1 @@',
		'-a',
		'+b',
		'\\ No newline at end of file',
	].join('\r\n'),
);
assert.equal(meta.lines[5].kind, 'meta');
assert.equal(meta.added, 1);
assert.equal(meta.removed, 1);

const truncated = parseUnifiedDiff(
	['--- a/README.md', '+++ b/README.md', '@@ -1 +1 @@', '-a', '+b partial']
		.join('\n')
		.slice(0, -4),
);
assert.equal(truncated.lines.at(-1)?.kind, 'add');
assert.equal(truncated.lines.at(-1)?.text, 'b par');

console.log('parser checks passed');
```

- [ ] **Step 2: Убедиться, что проверка падает**

```bash
cd /home/progger/Projects/pets/devgate/devgate-frontend/src
rm -rf /tmp/opencode/readme-diff-check/out
./node_modules/.bin/tsc src/shared/ui/diff-view/parse-unified-diff.ts \
  --outDir /tmp/opencode/readme-diff-check/out \
  --module commonjs --target es2022 --strict --skipLibCheck
```

Expected: FAIL — `error TS6053: File 'src/shared/ui/diff-view/parse-unified-diff.ts' not found`.

- [ ] **Step 3: Реализовать `parseUnifiedDiff`**

Файл `src/shared/ui/diff-view/parse-unified-diff.ts`. Правила:

- Нормализовать CRLF/CR в LF; убрать единственную пустую строку в конце (следствие `\n` после последней строки); пустой ввод → `{ lines: [], added: 0, removed: 0 }`.
- `--- ` и `+++ ` распознавать как `file` только в первых двух строках **до** первого хунка (`seenHunk`): удаление `-- foo` даёт `--- foo` и не должно стать заголовком.
- Заголовок хунка — `/^@@ -\d+(?:,\d+)? \+\d+(?:,\d+)? @@/`; из `-a[,b]` и `+c[,d]` брать стартовые номера, инициализировать счётчики `oldLine = a`, `newLine = c`.
- Внутри хунка: `+` → `add` (`newLine`, инкремент `newLine`), `-` → `del` (`oldLine`, инкремент `oldLine`), ` ` → `context` (оба номера, инкремент обоих), `\` → `meta`; пустая строка или неизвестный префикс → `context` (номера назначаются как у контекста).
- Для `add`/`del`/`context` отрезать ровно один префиксный символ в `text`; `file`/`hunk`/`meta` хранить целиком.
- `added`/`removed` — количество строк `add`/`del` (не символов); обрезанный diff обрабатывать построчно без специальных веток.

- [ ] **Step 4: Прогнать проверку — должна пройти**

```bash
cd /home/progger/Projects/pets/devgate/devgate-frontend/src
rm -rf /tmp/opencode/readme-diff-check/out
./node_modules/.bin/tsc src/shared/ui/diff-view/parse-unified-diff.ts \
  --outDir /tmp/opencode/readme-diff-check/out \
  --module commonjs --target es2022 --strict --skipLibCheck \
  && node /tmp/opencode/readme-diff-check/check.cjs
```

Expected: `parser checks passed`.

- [ ] **Step 5: Проверить типы всего проекта**

```bash
cd /home/progger/Projects/pets/devgate/devgate-frontend/src
npx tsc --noEmit
```

Expected: без ошибок.

- [ ] **Step 6: Коммит**

```bash
cd /home/progger/Projects/pets/devgate/devgate-frontend
git add src/shared/ui/diff-view/parse-unified-diff.ts
git commit -m "feat: добавить парсер unified diff для README"
```

---

### Task 3: Компонент `DiffView`

**Files:**
- Create: `src/shared/ui/diff-view/constants.ts`
- Create: `src/shared/ui/diff-view/index.tsx`
- Create: `src/shared/ui/diff-view/index.module.css`

**Interfaces:**
- Consumes: `parseUnifiedDiff`, `DiffLineType`, `DiffLineKind` из Task 2.
- Produces:
  - `type DiffViewProps = { diff: string }`
  - `const DiffView: FC<DiffViewProps>`
  - `const DIFF_VIEW_LABELS = { ariaLabel, added, removed }`
  - `const DIFF_LINE_MARKERS: Record<'add' | 'del' | 'context', string>`

- [ ] **Step 1: Создать `constants.ts`**

```ts
export const DIFF_VIEW_LABELS = {
	ariaLabel: 'Изменения в файле',
	added: 'добавлено строк',
	removed: 'удалено строк',
} as const;

export const DIFF_LINE_MARKERS = {
	add: '+',
	del: '-',
	context: ' ',
} as const;
```

- [ ] **Step 2: Создать `index.tsx`**

Экспорт `DiffView: FC<DiffViewProps>`, структура:

- `parsed = parseUnifiedDiff(diff)`; если `parsed.lines.length === 0` — вернуть `null`.
- Контейнер `<div role='group' aria-label={DIFF_VIEW_LABELS.ariaLabel}>`.
- Сводка `<p>` со `<span>` `+{parsed.added}` и `-{parsed.removed}`; `aria-label` вида `добавлено строк: N, удалено строк: M` (для читаемости скринридером).
- `<pre className={css.diff}><code>`; каждая строка — `<span className={clsx(css.line, LINE_CLASS[line.kind])}>`.
- Для `file`/`hunk`/`meta` — только текст строки (гуттеры пустые, заголовок на всю ширину).
- Для `add`/`del`/`context` — два гуттера (`oldLine`, `newLine`, пустая строка при `null`, `aria-hidden='true'`), маркер из `DIFF_LINE_MARKERS`, текст.
- Сопоставление классов вынести в локальную `const LINE_CLASS: Record<DiffLineKind, string | undefined>` (`context` → `undefined`, без пустого CSS-класса); ветвление по `kind` не должно индексировать `DIFF_LINE_MARKERS` заголовками.
- Локальный компонент `DiffLine` держит JSX одной строки (требование декомпозиции).

- [ ] **Step 3: Создать `index.module.css`**

Классы (lowerCamelCase): `root`, `summary`, `summaryAdd`, `summaryRemove`, `diff`, `line`, `lineFile`, `lineHunk`, `lineAdd`, `lineDel`, `lineMeta`, `gutter`, `marker`, `text`.

Требования:

- `.diff` — `max-block-size: 420px`, `overflow: auto`, `white-space: pre-wrap`, `tab-size: 4`, `font-size: 12px`, фон `--devgate-surface-sunken`, `border-radius: var(--mantine-radius-lg)`, отступы только `padding-block`/`padding-inline`.
- `.line` — `display: flex`, `gap: 8px`, `padding-inline: 10px`.
- `.lineAdd` — `light-dark(var(--mantine-color-mint-0), var(--mantine-color-mint-9))`; `.lineDel` — `light-dark(var(--mantine-color-red-0), var(--mantine-color-red-9))`; `.lineHunk` — приглушённый lavender/dark; `.lineFile`/`.lineMeta` — серый, meta курсивом.
- `.summaryAdd`/`.summaryRemove` — `mint`/`red` текстом, `font-variant-numeric: tabular-nums`.
- `.gutter` — `flex: none`, `min-inline-size: 2.5em`, `text-align: end`, `user-select: none`; `.marker` — `flex: none`, `inline-size: 1ch`, `text-align: center`; `.text` — `flex: 1 1 auto`, `min-inline-size: 0`, `overflow-wrap: anywhere`.

- [ ] **Step 4: Проверить типы и стиль**

```bash
cd /home/progger/Projects/pets/devgate/devgate-frontend/src
npx tsc --noEmit
pnpm lint
```

Expected: без ошибок.

- [ ] **Step 5: Коммит**

```bash
cd /home/progger/Projects/pets/devgate/devgate-frontend
git add src/shared/ui/diff-view/constants.ts \
        src/shared/ui/diff-view/index.tsx \
        src/shared/ui/diff-view/index.module.css
git commit -m "feat: добавить подсвеченный просмотр diff"
```

---

### Task 4: Интеграция в карточку генерации

**Files:**
- Modify: `src/views/service-detail/ui/docs-tab/ui/generation-detail-modal/index.tsx`
- Modify: `src/views/service-detail/ui/docs-tab/ui/generation-detail-modal/index.module.css`

**Interfaces:**
- Consumes: `DiffView` из Task 3; `generation.diff: string | null` из `ReadmeGenerationType`.
- Produces: вкладка «Diff» показывает подсвеченные строки; поведение пустого diff не меняется.

- [ ] **Step 1: Заменить рендер diff**

В `index.tsx`: добавить импорт `DiffView` из `@/shared/ui/diff-view`; в `GenerationContent` заменить

```tsx
<pre className={css.diff}>{generation.diff}</pre>
```

на

```tsx
<DiffView diff={generation.diff} />
```

Guard `generation.diff ? ... : <p>{README_DOCS_LABELS.noDiff}</p>` оставить без изменений.

- [ ] **Step 2: Удалить неиспользуемый CSS**

В `index.module.css` удалить блок `.diff` (строки 40–51: `max-block-size`/`padding`/`overflow`/`white-space`/фон/радиус). Проверить, что `css.diff` больше нигде в модалке не используется.

- [ ] **Step 3: Проверить типы, стиль и сборку**

```bash
cd /home/progger/Projects/pets/devgate/devgate-frontend/src
npx tsc --noEmit
pnpm lint
pnpm build
```

Expected: все команды завершаются успешно.

- [ ] **Step 4: Проверить вручную (если доступен dev-сервер)**

`pnpm dev` → сервис → вкладка «Документация» → «Подробнее» у генерации → вкладка «Diff»:
добавленные строки зелёные, удалённые красные, хунки приглушённые, сводка `+N / -M`, длинный diff скроллится;
то же в тёмной теме. Пустая генерация показывает прежнее сообщение «Diff пуст…».

- [ ] **Step 5: Коммит**

```bash
cd /home/progger/Projects/pets/devgate/devgate-frontend
git add src/views/service-detail/ui/docs-tab/ui/generation-detail-modal/index.tsx \
        src/views/service-detail/ui/docs-tab/ui/generation-detail-modal/index.module.css
git commit -m "feat: подсветить изменения README в карточке генерации"
```
