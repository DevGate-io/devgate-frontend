'use client';

import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import type { TemplateType } from '@/entities/template';
import { INTEGRATION_QUERY_KEYS } from '@/shared/api/integrations/query-keys';
import { TEMPLATE_QUERY_KEYS } from '@/shared/api/templates/query-keys';
import { templatesRepository } from '@/shared/api/templates/repository';
import { pageConfig } from '@/shared/config/page.config';
import { formatLabel } from '@/shared/lib/format-label';
import { getApiErrorMessage } from '@/shared/lib/get-api-error-message';
import { TEMPLATE_DETAIL_LABELS } from '@/views/template-detail/constants';

export const useTemplateHeaderSection = (template: TemplateType) => {
	const router = useRouter();
	const queryClient = useQueryClient();
	const [deleteOpened, { open: openDelete, close: closeDelete }] =
		useDisclosure(false);
	const [deleteRepository, setDeleteRepository] = useState(false);
	const repository = `${template.templateOwner}/${template.templateRepo}`;

	const deleteMutation = useMutation(
		(includeRepository: boolean) =>
			templatesRepository.delete(
				template.id,
				includeRepository ? repository : undefined,
			),
		{
			onSuccess: async (_, includeRepository) => {
				closeDelete();
				notifications.show({
					color: 'green',
					title: TEMPLATE_DETAIL_LABELS.deleteSuccessTitle,
					message: includeRepository
						? TEMPLATE_DETAIL_LABELS.deleteRepositorySuccessMessage
						: TEMPLATE_DETAIL_LABELS.deleteSuccessMessage,
				});
				if (includeRepository) {
					await queryClient.invalidateQueries([INTEGRATION_QUERY_KEYS.REPOS]);
				}
				await queryClient.invalidateQueries([TEMPLATE_QUERY_KEYS.LIST]);
				router.push(pageConfig.templates.list);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: TEMPLATE_DETAIL_LABELS.deleteErrorTitle,
					message: getApiErrorMessage(
						error,
						TEMPLATE_DETAIL_LABELS.deleteError,
					),
				});
			},
		},
	);

	return {
		handlers: {
			handleEdit: () =>
				router.push(pageConfig.templates.templateEdit(template.id)),
			handleOpenDelete: () => {
				setDeleteRepository(false);
				openDelete();
			},
			handleCloseDelete: closeDelete,
			handleConfirmDelete: () => deleteMutation.mutate(deleteRepository),
			handleDeleteRepositoryChange: setDeleteRepository,
		},
		state: {
			isLoading: deleteMutation.isLoading,
			deleteOpened,
			deleteRepository,
			deleteRepositoryLabel: formatLabel(
				TEMPLATE_DETAIL_LABELS.deleteRepositoryLabel,
				{ repository },
			),
			deleteConfirmMessage: formatLabel(
				TEMPLATE_DETAIL_LABELS.deleteConfirmMessage,
				{ name: template.name },
			),
		},
	};
};
