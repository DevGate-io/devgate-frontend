'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import type { TemplateType } from '@/entities/template';
import { TEMPLATE_QUERY_KEYS } from '@/shared/api/templates/query-keys';
import { templatesRepository } from '@/shared/api/templates/repository';
import { pageConfig } from '@/shared/config/page.config';
import { TEMPLATE_FORM_LABELS } from '@/views/template-form/constants';
import { buildUpdateTemplateDto } from '@/views/template-form/lib/build-update-template-dto';
import { templateToFormState } from '@/views/template-form/lib/template-to-form-state';
import { TEMPLATE_FORM_VALIDATORS } from '@/views/template-form/models/template-form.constants';
import type { TemplateFormStateType } from '@/views/template-form/types';

export const useUpdateTemplateForm = (template: TemplateType) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	const form = useForm<TemplateFormStateType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		validate: {
			name: TEMPLATE_FORM_VALIDATORS.name.check,
			slug: TEMPLATE_FORM_VALIDATORS.slug.check,
			integrationId: TEMPLATE_FORM_VALIDATORS.integrationId.check,
			templateOwner: TEMPLATE_FORM_VALIDATORS.templateOwner.check,
			templateRepo: TEMPLATE_FORM_VALIDATORS.templateRepo.check,
		},
		initialValues: templateToFormState(template),
	});

	const mutation = useMutation(
		(state: TemplateFormStateType) =>
			templatesRepository.update(template.id, buildUpdateTemplateDto(state)),
		{
			onSuccess: async (updated) => {
				notifications.show({
					color: 'green',
					title: TEMPLATE_FORM_LABELS.editSuccessTitle,
					message: TEMPLATE_FORM_LABELS.editSuccessMessage,
				});
				await queryClient.invalidateQueries([TEMPLATE_QUERY_KEYS.LIST]);
				await queryClient.invalidateQueries([
					TEMPLATE_QUERY_KEYS.DETAIL,
					updated.id,
				]);
				router.push(pageConfig.templates.template(updated.id));
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: TEMPLATE_FORM_LABELS.editErrorTitle,
					message:
						error instanceof Error
							? error.message
							: TEMPLATE_FORM_LABELS.errorMessage,
				});
			},
		},
	);

	return {
		form,
		handlers: {
			handleSubmit: (state: TemplateFormStateType) => mutation.mutate(state),
			handleCancel: () =>
				router.push(pageConfig.templates.template(template.id)),
		},
		state: {
			isLoading: mutation.isLoading,
		},
	};
};
