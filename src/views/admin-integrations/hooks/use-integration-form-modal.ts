'use client';

import { useForm } from '@mantine/form';
import { useEffect } from 'react';
import { IntegrationKind, IntegrationStatus } from '@/entities/integration';
import { ADMIN_INTEGRATIONS_MODAL_LABELS } from '@/views/admin-integrations/constants';

export type IntegrationFormValuesType = {
	name: string;
	provider: string;
	kind: IntegrationKind;
	status: IntegrationStatus;
	description: string;
	configUrl: string;
	docsUrl: string;
};

type UseIntegrationFormModalParams = {
	opened: boolean;
	mode: 'create' | 'edit';
	initialValues?: Partial<IntegrationFormValuesType>;
	onSubmit: (values: IntegrationFormValuesType) => void;
};

export const useIntegrationFormModal = ({
	opened,
	mode,
	initialValues,
	onSubmit,
}: UseIntegrationFormModalParams) => {
	const form = useForm<IntegrationFormValuesType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		initialValues: {
			name: initialValues?.name ?? '',
			provider: initialValues?.provider ?? '',
			kind: initialValues?.kind ?? IntegrationKind.SCM,
			status: initialValues?.status ?? IntegrationStatus.CONNECTED,
			description: initialValues?.description ?? '',
			configUrl: initialValues?.configUrl ?? '',
			docsUrl: initialValues?.docsUrl ?? '',
		},
		validate: {
			name: (value) =>
				value.trim().length > 0
					? null
					: ADMIN_INTEGRATIONS_MODAL_LABELS.name.required,
			provider: (value) =>
				value.trim().length > 0
					? null
					: ADMIN_INTEGRATIONS_MODAL_LABELS.provider.required,
			description: (value) =>
				value.trim().length > 0
					? null
					: ADMIN_INTEGRATIONS_MODAL_LABELS.description.required,
		},
	});

	useEffect(() => {
		if (!opened) {
			form.reset();
		}
	}, [opened, form]);

	const handleSubmit = form.onSubmit((values) => {
		onSubmit(values);
	});

	return {
		form,
		handleSubmit,
		title:
			mode === 'create'
				? ADMIN_INTEGRATIONS_MODAL_LABELS.createTitle
				: ADMIN_INTEGRATIONS_MODAL_LABELS.editTitle,
		submitLabel:
			mode === 'create'
				? ADMIN_INTEGRATIONS_MODAL_LABELS.create
				: ADMIN_INTEGRATIONS_MODAL_LABELS.save,
	};
};
