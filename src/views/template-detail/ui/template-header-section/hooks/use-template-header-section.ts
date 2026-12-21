'use client';

import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import type { TemplateType } from '@/entities/template';
import { TEMPLATE_QUERY_KEYS } from '@/shared/api/templates/query-keys';
import { templatesRepository } from '@/shared/api/templates/repository';
import { pageConfig } from '@/shared/config/page.config';
import { formatLabel } from '@/shared/lib/format-label';
import { TEMPLATE_DETAIL_LABELS } from '@/views/template-detail/constants';

export const useTemplateHeaderSection = (template: TemplateType) => {
	const router = useRouter();
	const queryClient = useQueryClient();
	const [deleteOpened, { open: openDelete, close: closeDelete }] =
		useDisclosure(false);

	const deleteMutation = useMutation(
		() => templatesRepository.delete(template.id),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: TEMPLATE_DETAIL_LABELS.deleteSuccessTitle,
					message: TEMPLATE_DETAIL_LABELS.deleteSuccessMessage,
				});
				await queryClient.invalidateQueries([TEMPLATE_QUERY_KEYS.LIST]);
				router.push(pageConfig.templates.list);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: TEMPLATE_DETAIL_LABELS.deleteErrorTitle,
					message:
						error instanceof Error
							? error.message
							: TEMPLATE_DETAIL_LABELS.deleteError,
				});
			},
		},
	);

	return {
		handlers: {
			handleEdit: () =>
				router.push(pageConfig.templates.templateEdit(template.id)),
			handleOpenDelete: openDelete,
			handleCloseDelete: closeDelete,
			handleConfirmDelete: () => {
				closeDelete();
				deleteMutation.mutate();
			},
		},
		state: {
			isLoading: deleteMutation.isLoading,
			deleteOpened,
			deleteConfirmMessage: formatLabel(
				TEMPLATE_DETAIL_LABELS.deleteConfirmMessage,
				{ name: template.name },
			),
		},
	};
};
