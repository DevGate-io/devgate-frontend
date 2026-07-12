import { Loader } from '@mantine/core';
import type { ReactNode } from 'react';
import { EmptyState } from '@/shared/ui/empty-state';
import { ErrorState } from '@/shared/ui/error-state';
import { CONTENT_BUILDER_LABELS } from './constants';
import css from './index.module.css';

type ContentBuilderProps<TData> = {
	data: TData | null | undefined;
	isLoading?: boolean;
	isError?: boolean;
	onRetry?: () => void;
	isEmpty?: (data: NonNullable<TData>) => boolean;
	loading?: ReactNode;
	error?: ReactNode;
	empty?: ReactNode;
	emptyTitle?: string;
	emptyDescription?: string;
	emptyActions?: ReactNode;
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
	emptyTitle,
	emptyDescription,
	emptyActions,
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
			title={emptyTitle ?? CONTENT_BUILDER_LABELS.emptyTitle}
			description={emptyDescription}
			actions={emptyActions}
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
