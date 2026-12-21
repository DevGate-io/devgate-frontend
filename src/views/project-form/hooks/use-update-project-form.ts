'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import type { ProjectType } from '@/entities/project';
import { PROJECT_QUERY_KEYS } from '@/shared/api/projects/query-keys';
import { projectsRepository } from '@/shared/api/projects/repository';
import { pageConfig } from '@/shared/config/page.config';
import { PROJECT_FORM_LABELS } from '@/views/project-form/constants';
import { buildUpdateProjectDto } from '@/views/project-form/lib/build-update-project-dto';
import { projectToFormState } from '@/views/project-form/lib/project-to-form-state';
import { PROJECT_FORM_VALIDATORS } from '@/views/project-form/models/project-form.constants';
import type { ProjectFormStateType } from '@/views/project-form/types';

export const useUpdateProjectForm = (project: ProjectType) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	const form = useForm<ProjectFormStateType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		validate: {
			name: PROJECT_FORM_VALIDATORS.name.check,
			slug: PROJECT_FORM_VALIDATORS.slug.check,
			teamId: PROJECT_FORM_VALIDATORS.teamId.check,
		},
		initialValues: projectToFormState(project),
	});

	const mutation = useMutation(
		(state: ProjectFormStateType) =>
			projectsRepository.update(project.id, buildUpdateProjectDto(state)),
		{
			onSuccess: async (updated) => {
				notifications.show({
					color: 'green',
					title: PROJECT_FORM_LABELS.editSuccessTitle,
					message: PROJECT_FORM_LABELS.editSuccessMessage,
				});
				await queryClient.invalidateQueries([PROJECT_QUERY_KEYS.LIST]);
				await queryClient.invalidateQueries([
					PROJECT_QUERY_KEYS.DETAIL,
					updated.id,
				]);
				router.push(pageConfig.projects.project(updated.id));
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: PROJECT_FORM_LABELS.editErrorTitle,
					message:
						error instanceof Error
							? error.message
							: PROJECT_FORM_LABELS.errorMessage,
				});
			},
		},
	);

	return {
		form,
		handlers: {
			handleSubmit: (state: ProjectFormStateType) => mutation.mutate(state),
			handleCancel: () => router.push(pageConfig.projects.project(project.id)),
		},
		state: {
			isLoading: mutation.isLoading,
		},
	};
};
