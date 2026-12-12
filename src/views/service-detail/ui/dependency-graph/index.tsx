'use client';

import dynamic from 'next/dynamic';
import { type FC, useRef } from 'react';
import { EmptyState } from '@/shared/ui/empty-state';
import { SERVICE_DETAIL_LABELS } from '@/views/service-detail/constants';
import type { ServiceGraphType } from '@/views/service-detail/lib/compute-service-graph';
import {
	GRAPH_ARROW_LENGTH,
	GRAPH_ARROW_REL_POS,
	GRAPH_COOLDOWN_MS,
	GRAPH_HEIGHT,
	GRAPH_NODE_REL_SIZE,
} from '@/views/service-detail/ui/dependency-graph/constants';
import { useContainerWidth } from '@/views/service-detail/ui/dependency-graph/hooks/use-container-width';
import { useForceGraphHandle } from '@/views/service-detail/ui/dependency-graph/hooks/use-force-graph-handle';
import { useGraphColors } from '@/views/service-detail/ui/dependency-graph/hooks/use-graph-colors';
import { useGraphData } from '@/views/service-detail/ui/dependency-graph/hooks/use-graph-data';
import { useGraphHighlight } from '@/views/service-detail/ui/dependency-graph/hooks/use-graph-highlight';
import { useGraphInteractions } from '@/views/service-detail/ui/dependency-graph/hooks/use-graph-interactions';
import { useGraphRenderers } from '@/views/service-detail/ui/dependency-graph/hooks/use-graph-renderers';
import css from './index.module.css';

// force-graph под капотом обращается к window/document на module-load,
// поэтому нужен ssr:false — компонент рендерится только на клиенте.
const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), {
	ssr: false,
});

type DependencyGraphCanvasProps = {
	graph: ServiceGraphType;
};

export const DependencyGraphCanvas: FC<DependencyGraphCanvasProps> = ({
	graph,
}) => {
	const containerRef = useRef<HTMLDivElement>(null);
	const width = useContainerWidth(containerRef);
	const { colors } = useGraphColors();
	const { data, adjacency } = useGraphData(graph);
	const { handleHover, isNodeHighlighted, isLinkHighlighted } =
		useGraphHighlight(adjacency);
	const { drawNode, drawNodePointerArea } = useGraphRenderers({
		colors,
		isNodeHighlighted,
	});
	const { setForceGraphRef, handleEngineStop } = useForceGraphHandle();
	const {
		getNodeVal,
		getLinkColor,
		getLinkWidth,
		getLinkArrowColor,
		handleNodeClick,
		handleNodeHover,
	} = useGraphInteractions({
		linkColor: colors.link,
		linkFadedColor: colors.linkFaded,
		isLinkHighlighted,
		handleHover,
	});

	if (graph.nodes.length === 0) {
		return (
			<section className={css.root}>
				<header className={css.head}>
					<h2 className={css.title}>
						{SERVICE_DETAIL_LABELS.dependenciesTitle}
					</h2>
				</header>
				<EmptyState
					variant='inline'
					title={SERVICE_DETAIL_LABELS.dependenciesEmpty}
				/>
			</section>
		);
	}

	return (
		<section className={css.root}>
			<header className={css.head}>
				<h2 className={css.title}>{SERVICE_DETAIL_LABELS.dependenciesTitle}</h2>
				<span className={css.legend}>
					{SERVICE_DETAIL_LABELS.dependencyGraphLegend}
				</span>
			</header>

			<div ref={containerRef} className={css.canvas}>
				{width > 0 && (
					<ForceGraph2D
						ref={setForceGraphRef as never}
						graphData={data}
						width={width}
						height={GRAPH_HEIGHT}
						cooldownTime={GRAPH_COOLDOWN_MS}
						onEngineStop={handleEngineStop}
						backgroundColor='transparent'
						nodeRelSize={GRAPH_NODE_REL_SIZE}
						nodeVal={getNodeVal}
						nodeLabel='name'
						nodeCanvasObject={drawNode}
						nodePointerAreaPaint={drawNodePointerArea}
						linkColor={getLinkColor}
						linkWidth={getLinkWidth}
						linkDirectionalArrowLength={GRAPH_ARROW_LENGTH}
						linkDirectionalArrowRelPos={GRAPH_ARROW_REL_POS}
						linkDirectionalArrowColor={getLinkArrowColor}
						onNodeClick={handleNodeClick}
						onNodeHover={handleNodeHover}
					/>
				)}
			</div>
		</section>
	);
};
