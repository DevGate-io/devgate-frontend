'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import { TEMPLATE_QUERY_KEYS } from '@/shared/api/templates/query-keys';
import { templatesRepository } from '@/shared/api/templates/repository';
import type { CreateTemplateDtoType } from '@/shared/api/templates/types';
import { pageConfig } from '@/shared/config/page.config';
import { TEMPLATE_FORM_LABELS } from '@/views/template-form/constants';
import { buildCreateTemplateDto } from '@/views/template-form/lib/build-create-template-dto';
import {
	TEMPLATE_FORM_DEFAULT_STATE,
	TEMPLATE_FORM_VALIDATORS,
} from '@/views/template-form/models/template-form.constants';
import type { TemplateFormStateType } from '@/views/template-form/types';

export const useCreateTemplateForm = () => {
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
		initialValues: TEMPLATE_FORM_DEFAULT_STATE,
	});

	const mutation = useMutation(
		(state: TemplateFormStateType) =>
			templatesRepository.create(
				buildCreateTemplateDto(state) satisfies CreateTemplateDtoType,
			),
		{
			onSuccess: async (created) => {
				notifications.show({
					color: 'green',
					title: TEMPLATE_FORM_LABELS.successTitle,
					message: TEMPLATE_FORM_LABELS.successMessage,
				});
				await queryClient.invalidateQueries([TEMPLATE_QUERY_KEYS.LIST]);
				router.push(pageConfig.templates.template(created.id));
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: TEMPLATE_FORM_LABELS.errorTitle,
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
			handleCancel: () => router.push(pageConfig.templates.list),
		},
		state: {
			isLoading: mutation.isLoading,
		},
	};
};
