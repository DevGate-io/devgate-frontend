'use client';

const INLINE_TOKEN_PATTERN = /(\*\*[^*]+?\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
const LINK_PATTERN = /^\[([^\]]+)\]\(([^)]+)\)$/;
const HEADING_PATTERN = /^(#{1,3})\s+(.+)$/;
const LIST_ITEM_PATTERN = /^[-*]\s+(.+)$/;

export type MarkdownInlineType =
	| { type: 'text'; value: string }
	| { type: 'strong'; value: string }
	| { type: 'code'; value: string }
	| { type: 'link'; label: string; href: string };

export type MarkdownBlockType =
	| { type: 'heading'; level: 1 | 2 | 3; children: MarkdownInlineType[] }
	| { type: 'paragraph'; children: MarkdownInlineType[] }
	| { type: 'list'; items: MarkdownInlineType[][] }
	| { type: 'link'; label: string; href: string };

const parseInline = (text: string): MarkdownInlineType[] => {
	const nodes: MarkdownInlineType[] = [];
	let cursor = 0;

	for (const match of text.matchAll(INLINE_TOKEN_PATTERN)) {
		const index = match.index ?? 0;

		if (index > cursor) {
			nodes.push({ type: 'text', value: text.slice(cursor, index) });
		}

		const token = match[1];

		if (token.startsWith('**')) {
			nodes.push({ type: 'strong', value: token.slice(2, -2) });
		} else if (token.startsWith('`')) {
			nodes.push({ type: 'code', value: token.slice(1, -1) });
		} else {
			const link = LINK_PATTERN.exec(token);

			if (link) {
				nodes.push({ type: 'link', label: link[1], href: link[2] });
			}
		}

		cursor = index + token.length;
	}

	if (cursor < text.length) {
		nodes.push({ type: 'text', value: text.slice(cursor) });
	}

	return nodes;
};

const parseMarkdown = (content: string): MarkdownBlockType[] => {
	const lines = content.replace(/\r\n?/g, '\n').split('\n');
	const blocks: MarkdownBlockType[] = [];
	let listItems: MarkdownInlineType[][] = [];
	let paragraph: string[] = [];

	const flushList = () => {
		if (listItems.length > 0) {
			blocks.push({ type: 'list', items: listItems });
			listItems = [];
		}
	};

	const flushParagraph = () => {
		if (paragraph.length > 0) {
			blocks.push({
				type: 'paragraph',
				children: parseInline(paragraph.join(' ')),
			});
			paragraph = [];
		}
	};

	for (const rawLine of lines) {
		const line = rawLine.trim();

		if (!line) {
			flushList();
			flushParagraph();
			continue;
		}

		const heading = HEADING_PATTERN.exec(line);

		if (heading) {
			flushList();
			flushParagraph();
			blocks.push({
				type: 'heading',
				level: heading[1].length as 1 | 2 | 3,
				children: parseInline(heading[2]),
			});
			continue;
		}

		const link = LINK_PATTERN.exec(line);

		if (link) {
			flushList();
			flushParagraph();
			blocks.push({ type: 'link', label: link[1], href: link[2] });
			continue;
		}

		const listItem = LIST_ITEM_PATTERN.exec(line);

		if (listItem) {
			flushParagraph();
			listItems.push(parseInline(listItem[1]));
			continue;
		}

		flushList();
		paragraph.push(line);
	}

	flushList();
	flushParagraph();

	return blocks;
};

export const useMarkdownContent = (content: string) => parseMarkdown(content);
