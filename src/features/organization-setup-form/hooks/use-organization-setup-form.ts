import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import type { OrganizationType } from '@/entities/organization';
import { buildCreateOrganizationDto } from '@/features/organization-setup-form/lib/build-create-organization-dto';
import { createDepartmentNode } from '@/features/organization-setup-form/lib/create-department-node';
import { validateOrganizationSetupForm } from '@/features/organization-setup-form/lib/validate-organization-setup-form';
import {
	ORGANIZATION_SETUP_FORM_DEFAULT_STATE,
	ORGANIZATION_SETUP_FORM_LABELS,
} from '@/features/organization-setup-form/models/organization-setup-form.constants';
import type { OrganizationSetupFormStateType } from '@/features/organization-setup-form/types';
import { ORGANIZATION_QUERY_KEYS } from '@/shared/api/organizations/query-keys';
import { organizationsRepository } from '@/shared/api/organizations/repository';
import { useOrganizationStore } from '@/shared/stores/use-organization-store';

export const useOrganizationSetupForm = (redirectTo: string) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	const form = useForm<OrganizationSetupFormStateType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		validate: validateOrganizationSetupForm,
		initialValues: ORGANIZATION_SETUP_FORM_DEFAULT_STATE,
	});

	const mutation = useMutation<
		OrganizationType,
		unknown,
		OrganizationSetupFormStateType
	>(
		(state) =>
			organizationsRepository.create(buildCreateOrganizationDto(state)),
		{
			onSuccess: (created) => {
				// Append to the cached list so the setup gate does not bounce back on a
				// stale empty list and the header switcher shows the new organization.
				queryClient.setQueryData<OrganizationType[]>(
					[ORGANIZATION_QUERY_KEYS.LIST],
					(prev = []) => [...prev, created],
				);
				useOrganizationStore.getState().selectOrganization(created.id);
				notifications.show({
					color: 'green',
					title: ORGANIZATION_SETUP_FORM_LABELS.successTitle,
					message: ORGANIZATION_SETUP_FORM_LABELS.successMessage,
				});
				router.replace(redirectTo);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: ORGANIZATION_SETUP_FORM_LABELS.errorTitle,
					message:
						error instanceof Error
							? error.message
							: ORGANIZATION_SETUP_FORM_LABELS.errorMessage,
				});
			},
		},
	);

	return {
		form,
		handlers: {
			handleSubmit: (state: OrganizationSetupFormStateType) =>
				mutation.mutate(state),
			handleAddDepartment: (listPath: string) =>
				form.insertListItem(listPath, createDepartmentNode()),
			handleRemoveDepartment: (listPath: string, index: number) =>
				form.removeListItem(listPath, index),
		},
		state: {
			isLoading: mutation.isLoading,
		},
	};
};
