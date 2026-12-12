'use client';

const HUNK_HEADER_RE = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/;

export type DiffLineKind = 'file' | 'hunk' | 'add' | 'del' | 'context' | 'meta';

export type DiffLineType = {
	kind: DiffLineKind;
	text: string;
	oldLine: number | null;
	newLine: number | null;
};

export type ParsedDiffType = {
	lines: DiffLineType[];
	added: number;
	removed: number;
};

const parseUnifiedDiff = (diff: string): ParsedDiffType => {
	const lines: DiffLineType[] = [];
	let added = 0;
	let removed = 0;

	if (diff.length === 0) {
		return { lines, added, removed };
	}

	const rawLines = diff.replace(/\r\n?/g, '\n').split('\n');
	if (rawLines.at(-1) === '') {
		rawLines.pop();
	}

	let seenHunk = false;
	let oldLine = 0;
	let newLine = 0;

	rawLines.forEach((raw, index) => {
		if (!seenHunk && index < 2) {
			const isFileHeader =
				(index === 0 && raw.startsWith('--- ')) ||
				(index === 1 && raw.startsWith('+++ '));
			if (isFileHeader) {
				lines.push({ kind: 'file', text: raw, oldLine: null, newLine: null });
				return;
			}
		}

		const hunkHeader = HUNK_HEADER_RE.exec(raw);
		if (hunkHeader) {
			seenHunk = true;
			oldLine = Number(hunkHeader[1]);
			newLine = Number(hunkHeader[2]);
			lines.push({ kind: 'hunk', text: raw, oldLine: null, newLine: null });
			return;
		}

		if (!seenHunk) {
			lines.push({ kind: 'meta', text: raw, oldLine: null, newLine: null });
			return;
		}

		const prefix = raw.charAt(0);

		if (prefix === '+') {
			lines.push({ kind: 'add', text: raw.slice(1), oldLine: null, newLine });
			newLine += 1;
			added += 1;
			return;
		}

		if (prefix === '-') {
			lines.push({ kind: 'del', text: raw.slice(1), oldLine, newLine: null });
			oldLine += 1;
			removed += 1;
			return;
		}

		if (prefix === '\\') {
			lines.push({ kind: 'meta', text: raw, oldLine: null, newLine: null });
			return;
		}

		lines.push({
			kind: 'context',
			text: prefix === ' ' ? raw.slice(1) : raw,
			oldLine,
			newLine,
		});
		oldLine += 1;
		newLine += 1;
	});

	return { lines, added, removed };
};

export const useDiffView = (diff: string) => parseUnifiedDiff(diff);
