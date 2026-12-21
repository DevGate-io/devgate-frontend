'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import type { TemplateType } from '@/entities/template';
import { SERVICE_QUERY_KEYS } from '@/shared/api/services/query-keys';
import { templatesRepository } from '@/shared/api/templates/repository';
import type { RunTemplateDtoType } from '@/shared/api/templates/types';
import { pageConfig } from '@/shared/config/page.config';
import { getApiErrorMessage } from '@/shared/lib/get-api-error-message';
import { TEMPLATE_RUN_LABELS } from '@/views/template-run/constants';
import { buildFormDefaults } from '@/views/template-run/lib/build-form-defaults';
import { buildRunTemplateDto } from '@/views/template-run/lib/build-run-template-dto';
import { TEMPLATE_RUN_FORM_VALIDATORS } from '@/views/template-run/models/template-run-form.constants';
import type { TemplateRunFormStateType } from '@/views/template-run/types';

export const useTemplateRunForm = (template: TemplateType) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	const form = useForm<TemplateRunFormStateType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		validate: {
			newRepoName: TEMPLATE_RUN_FORM_VALIDATORS.newRepoName.check,
			ownerTeamId: TEMPLATE_RUN_FORM_VALIDATORS.ownerTeamId.check,
			projectId: TEMPLATE_RUN_FORM_VALIDATORS.projectId.check,
		},
		initialValues: buildFormDefaults(template),
	});

	const mutation = useMutation(
		(state: TemplateRunFormStateType) =>
			templatesRepository.run(
				template.id,
				buildRunTemplateDto(state) satisfies RunTemplateDtoType,
			),
		{
			onSuccess: async (created) => {
				notifications.show({
					color: 'green',
					title: TEMPLATE_RUN_LABELS.successTitle,
					message: `«${created.name}» ${TEMPLATE_RUN_LABELS.successMessageSuffix} «${template.name}».`,
				});
				await queryClient.invalidateQueries([SERVICE_QUERY_KEYS.LIST]);
				router.push(pageConfig.catalog.service(created.id));
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: TEMPLATE_RUN_LABELS.errorTitle,
					message: getApiErrorMessage(error, TEMPLATE_RUN_LABELS.errorMessage),
				});
			},
		},
	);

	return {
		form,
		handlers: {
			handleSubmit: (state: TemplateRunFormStateType) => mutation.mutate(state),
			handleCancel: () =>
				router.push(pageConfig.templates.template(template.id)),
		},
		state: {
			isLoading: mutation.isLoading,
		},
	};
};
