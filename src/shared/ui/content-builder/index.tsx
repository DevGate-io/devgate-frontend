import { Loader } from '@mantine/core';
import type { ReactNode } from 'react';
import { EmptyState } from '@/shared/ui/empty-state';
import { ErrorState } from '@/shared/ui/error-state';
import { CONTENT_BUILDER_LABELS } from './constants';
import css from './index.module.css';

export type EmptyStateContentType = {
	title?: string;
	description?: string;
	actions?: ReactNode;
};

type ContentBuilderProps<TData> = {
	data: TData | null | undefined;
	isLoading?: boolean;
	isError?: boolean;
	onRetry?: () => void;
	isEmpty?: (data: NonNullable<TData>) => boolean;
	loading?: ReactNode;
	error?: ReactNode;
	empty?: ReactNode;
	emptyState?: EmptyStateContentType;
	children: (data: NonNullable<TData>) => ReactNode;
};

export const ContentBuilder = <TData,>({
	data,
	isLoading,
	isError,
	onRetry,
	isEmpty,
	loading,
	error,
	empty,
	emptyState,
	children,
}: ContentBuilderProps<TData>) => {
	if (isLoading) {
		return (
			loading ?? (
				<output
					className={css.loader}
					aria-label={CONTENT_BUILDER_LABELS.loading}
				>
					<Loader color='lavender' />
				</output>
			)
		);
	}

	if (isError) {
		return error ?? <ErrorState onRetry={onRetry} />;
	}

	const emptyNode = empty ?? (
		<EmptyState
			title={emptyState?.title ?? CONTENT_BUILDER_LABELS.emptyTitle}
			description={emptyState?.description}
			actions={emptyState?.actions}
		/>
	);

	if (data == null) {
		return emptyNode;
	}

	const isDataEmpty = isEmpty
		? isEmpty(data)
		: Array.isArray(data) && data.length === 0;

	if (isDataEmpty) {
		return emptyNode;
	}

	return children(data);
};
