'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import { PROJECT_QUERY_KEYS } from '@/shared/api/projects/query-keys';
import { projectsRepository } from '@/shared/api/projects/repository';
import type { CreateProjectDtoType } from '@/shared/api/projects/types';
import { pageConfig } from '@/shared/config/page.config';
import { PROJECT_FORM_LABELS } from '@/views/project-form/constants';
import { buildCreateProjectDto } from '@/views/project-form/lib/build-create-project-dto';
import {
	PROJECT_FORM_DEFAULT_STATE,
	PROJECT_FORM_VALIDATORS,
} from '@/views/project-form/models/project-form.constants';
import type { ProjectFormStateType } from '@/views/project-form/types';

export const useCreateProjectForm = () => {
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
		initialValues: PROJECT_FORM_DEFAULT_STATE,
	});

	const mutation = useMutation(
		(state: ProjectFormStateType) =>
			projectsRepository.create(
				buildCreateProjectDto(state) satisfies CreateProjectDtoType,
			),
		{
			onSuccess: async (created) => {
				notifications.show({
					color: 'green',
					title: PROJECT_FORM_LABELS.successTitle,
					message: PROJECT_FORM_LABELS.successMessage,
				});
				await queryClient.invalidateQueries([PROJECT_QUERY_KEYS.LIST]);
				router.push(pageConfig.projects.project(created.id));
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: PROJECT_FORM_LABELS.errorTitle,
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
			handleCancel: () => router.push(pageConfig.projects.list),
		},
		state: {
			isLoading: mutation.isLoading,
		},
	};
};
