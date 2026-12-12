import type { FC, ReactNode } from 'react';
import css from './index.module.css';

type MarkdownContentProps = {
	content: string;
};

const INLINE_TOKEN_RE = /(\*\*[^*]+?\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

const renderInline = (text: string, keyBase: number): ReactNode[] => {
	const nodes: ReactNode[] = [];
	let cursor = 0;
	let index = keyBase;
	let match = INLINE_TOKEN_RE.exec(text);

	while (match !== null) {
		if (match.index > cursor) {
			nodes.push(text.slice(cursor, match.index));
		}

		const token = match[1];

		if (token.startsWith('**')) {
			nodes.push(<strong key={index}>{token.slice(2, -2)}</strong>);
		} else if (token.startsWith('`')) {
			nodes.push(<code key={index}>{token.slice(1, -1)}</code>);
		} else {
			const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
			if (link) {
				nodes.push(
					<a key={index} href={link[2]}>
						{link[1]}
					</a>,
				);
			}
		}

		cursor = match.index + token.length;
		index += 1;
		match = INLINE_TOKEN_RE.exec(text);
	}

	if (cursor < text.length) {
		nodes.push(text.slice(cursor));
	}

	return nodes;
};

const resolveLinkTarget = (href: string): string => {
	if (href.startsWith('http://') || href.startsWith('https://')) {
		return href;
	}
	return href;
};

export const MarkdownContent: FC<MarkdownContentProps> = ({ content }) => {
	const lines = content.replace(/\r\n?/g, '\n').split('\n');
	const blocks: ReactNode[] = [];
	const listItems: ReactNode[] = [];
	const paragraph: string[] = [];
	let key = 0;

	const flushList = () => {
		if (listItems.length > 0) {
			blocks.push(
				<ul key={key}>
					{listItems.map((item, index) => (
						<li key={index}>{item}</li>
					))}
				</ul>,
			);
			listItems.length = 0;
			key += 1;
		}
	};

	const flushParagraph = () => {
		if (paragraph.length > 0) {
			blocks.push(
				<p key={key}>{renderInline(paragraph.join(' '), key * 100 + 1)}</p>,
			);
			paragraph.length = 0;
			key += 1;
		}
	};

	for (const rawLine of lines) {
		const line = rawLine.trim();

		if (!line) {
			flushList();
			flushParagraph();
			key += 1;
			continue;
		}

		const heading = /^(#{1,3})\s+(.+)$/.exec(line);
		if (heading) {
			flushList();
			flushParagraph();
			const level = heading[1].length;
			const child = renderInline(heading[2], key * 100 + 1);
			if (level === 1) {
				blocks.push(<h1 key={key}>{child}</h1>);
			} else if (level === 2) {
				blocks.push(<h2 key={key}>{child}</h2>);
			} else {
				blocks.push(<h3 key={key}>{child}</h3>);
			}
			key += 1;
			continue;
		}

		const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(line);
		if (link) {
			flushList();
			flushParagraph();
			blocks.push(
				<a key={key} href={resolveLinkTarget(link[2])}>
					{link[1]}
				</a>,
			);
			key += 1;
			continue;
		}

		const listItem = /^[-*]\s+(.+)$/.exec(line);
		if (listItem) {
			flushParagraph();
			listItems.push(renderInline(listItem[1], key * 100 + listItems.length));
			key += 1;
			continue;
		}

		flushList();
		paragraph.push(line);
	}
	flushList();
	flushParagraph();

	return <article className={css.root}>{blocks}</article>;
};
