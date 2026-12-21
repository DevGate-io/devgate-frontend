'use client';

import { useRouter } from 'next/navigation';
import { pageConfig } from '@/shared/config/page.config';
import {
	GRAPH_NODE_VAL_CURRENT,
	GRAPH_NODE_VAL_NEIGHBOR,
	GRAPH_NODE_VAL_OTHER,
} from '@/views/service-detail/ui/dependency-graph/constants';
import type {
	GraphLinkRuntimeType,
	GraphNodeRuntimeType,
} from '@/views/service-detail/ui/dependency-graph/types';

type UseGraphInteractionsParams = {
	linkColor: string;
	linkFadedColor: string;
	isLinkHighlighted: (link: GraphLinkRuntimeType) => boolean;
	handleHover: (node: GraphNodeRuntimeType | null) => void;
};

export const useGraphInteractions = ({
	linkColor,
	linkFadedColor,
	isLinkHighlighted,
	handleHover,
}: UseGraphInteractionsParams) => {
	const router = useRouter();

	const getNodeVal = (rawNode: object): number => {
		const node = rawNode as GraphNodeRuntimeType;

		if (node.isCurrent) return GRAPH_NODE_VAL_CURRENT;
		if (node.isNeighbor) return GRAPH_NODE_VAL_NEIGHBOR;

		return GRAPH_NODE_VAL_OTHER;
	};

	const getLinkColor = (link: object): string =>
		isLinkHighlighted(link as GraphLinkRuntimeType)
			? linkColor
			: linkFadedColor;

	const getLinkWidth = (link: object): number =>
		isLinkHighlighted(link as GraphLinkRuntimeType) ? 1.4 : 0.8;

	const getLinkArrowColor = (): string => linkColor;

	const handleNodeClick = (rawNode: object) => {
		const node = rawNode as GraphNodeRuntimeType;
		router.push(pageConfig.catalog.service(node.id));
	};

	const handleNodeHover = (rawNode: object | null) => {
		handleHover((rawNode as GraphNodeRuntimeType | null) ?? null);
	};

	return {
		getNodeVal,
		getLinkColor,
		getLinkWidth,
		getLinkArrowColor,
		handleNodeClick,
		handleNodeHover,
	};
};
