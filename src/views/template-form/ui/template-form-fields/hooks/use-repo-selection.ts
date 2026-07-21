'use client';

import type { UseFormReturnType } from '@mantine/form';
import { useState } from 'react';
import type { TemplateFormStateType } from '@/views/template-form/types';

export const useRepoSelection = (
	form: UseFormReturnType<TemplateFormStateType>,
) => {
	const initialValues = form.getValues();
	const [integrationId, setIntegrationId] = useState(
		initialValues.integrationId,
	);
	const [selectedRepo, setSelectedRepo] = useState(
		initialValues.templateOwner && initialValues.templateRepo
			? { owner: initialValues.templateOwner, repo: initialValues.templateRepo }
			: null,
	);

	const handleIntegrationChange = (value: string | null) => {
		const nextIntegrationId = value ?? '';
		setIntegrationId(nextIntegrationId);
		setSelectedRepo(null);
		form.setFieldValue('integrationId', nextIntegrationId);
		form.setFieldValue('templateOwner', '');
		form.setFieldValue('templateRepo', '');
	};

	const handleSelectRepo = (owner: string, repo: string) => {
		setSelectedRepo({ owner, repo });
		form.setFieldValue('templateOwner', owner);
		form.setFieldValue('templateRepo', repo);
	};

	return {
		integrationId,
		selectedRepo,
		handlers: {
			handleIntegrationChange,
			handleSelectRepo,
		},
	};
};
