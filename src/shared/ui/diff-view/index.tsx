import { VisuallyHidden } from '@mantine/core';
import clsx from 'clsx';
import type { FC } from 'react';
import { DIFF_LINE_MARKERS, DIFF_VIEW_LABELS } from './constants';
import css from './index.module.css';
import type { DiffLineKind, DiffLineType } from './parse-unified-diff';
import { parseUnifiedDiff } from './parse-unified-diff';

export type DiffViewProps = {
	diff: string;
};

type HeaderDiffLineKind = 'file' | 'hunk' | 'meta';

const LINE_CLASS: Record<DiffLineKind, string | undefined> = {
	file: css.lineFile,
	hunk: css.lineHunk,
	add: css.lineAdd,
	del: css.lineDel,
	context: undefined,
	meta: css.lineMeta,
};

const isHeaderLine = (kind: DiffLineKind): kind is HeaderDiffLineKind =>
	kind === 'file' || kind === 'hunk' || kind === 'meta';

const DiffLine: FC<{ line: DiffLineType }> = ({ line }) => {
	if (isHeaderLine(line.kind)) {
		return (
			<span className={clsx(css.line, LINE_CLASS[line.kind])}>
				<span className={css.text}>{line.text}</span>
			</span>
		);
	}

	return (
		<span className={clsx(css.line, LINE_CLASS[line.kind])}>
			<span className={css.gutter} aria-hidden='true'>
				{line.oldLine ?? ''}
			</span>
			<span className={css.gutter} aria-hidden='true'>
				{line.newLine ?? ''}
			</span>
			<span className={css.marker}>{DIFF_LINE_MARKERS[line.kind]}</span>
			<span className={css.text}>{line.text}</span>
		</span>
	);
};

export const DiffView: FC<DiffViewProps> = ({ diff }) => {
	const parsed = parseUnifiedDiff(diff);

	if (parsed.lines.length === 0) {
		return null;
	}

	return (
		<section className={css.root} aria-label={DIFF_VIEW_LABELS.ariaLabel}>
			<p className={css.summary}>
				<span className={css.summaryAdd} aria-hidden='true'>
					+{parsed.added}
				</span>
				<span className={css.summaryRemove} aria-hidden='true'>
					-{parsed.removed}
				</span>
				<VisuallyHidden>
					{`${DIFF_VIEW_LABELS.added}: ${parsed.added}, ${DIFF_VIEW_LABELS.removed}: ${parsed.removed}`}
				</VisuallyHidden>
			</p>
			<pre className={css.diff}>
				<code>
					{parsed.lines.map((line, index) => (
						<DiffLine key={index} line={line} />
					))}
				</code>
			</pre>
		</section>
	);
};
