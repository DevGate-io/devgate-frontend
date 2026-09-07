import { TEMPLATE_RUN_LABELS } from '@/views/template-run/constants';

const required = (message: string) => (value: string) =>
	value.trim().length > 0 ? null : message;

export const TEMPLATE_RUN_FORM_VALIDATORS = {
	newRepoName: {
		check: required(TEMPLATE_RUN_LABELS.newRepoName.requiredError),
	},
	ownerTeamId: {
		check: required(TEMPLATE_RUN_LABELS.ownerTeam.requiredError),
	},
	projectId: {
		check: required(TEMPLATE_RUN_LABELS.project.requiredError),
	},
};
