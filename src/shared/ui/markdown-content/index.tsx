import type { FC } from 'react';
import {
	type MarkdownBlockType,
	type MarkdownInlineType,
	useMarkdownContent,
} from '@/shared/hooks/use-markdown-content';
import css from './index.module.css';

type MarkdownContentProps = {
	content: string;
};

const renderInlineNodes = (nodes: MarkdownInlineType[]) =>
	nodes.map((node, index) => {
		switch (node.type) {
			case 'strong':
				return <strong key={index}>{node.value}</strong>;
			case 'code':
				return <code key={index}>{node.value}</code>;
			case 'link':
				return (
					<a key={index} href={node.href}>
						{node.label}
					</a>
				);
			default:
				return node.value;
		}
	});

const renderBlock = (block: MarkdownBlockType, index: number) => {
	switch (block.type) {
		case 'heading': {
			const children = renderInlineNodes(block.children);

			if (block.level === 1) {
				return <h1 key={index}>{children}</h1>;
			}

			if (block.level === 2) {
				return <h2 key={index}>{children}</h2>;
			}

			return <h3 key={index}>{children}</h3>;
		}
		case 'paragraph':
			return <p key={index}>{renderInlineNodes(block.children)}</p>;
		case 'list':
			return (
				<ul key={index}>
					{block.items.map((item, itemIndex) => (
						<li key={itemIndex}>{renderInlineNodes(item)}</li>
					))}
				</ul>
			);
		case 'link':
			return (
				<a key={index} href={block.href}>
					{block.label}
				</a>
			);
	}
};

export const MarkdownContent: FC<MarkdownContentProps> = ({ content }) => {
	const blocks = useMarkdownContent(content);

	return <article className={css.root}>{blocks.map(renderBlock)}</article>;
};
