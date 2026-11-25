const CATALOG = '/catalog';
const TEMPLATES = '/templates';
const TEAMS = '/teams';
const PROJECTS = '/projects';
const SETTINGS = '/settings';
const ADMIN = '/admin';
const USERS = '/users';
const SUMMARIES = '/summaries';
const SETUP = '/setup';

export const pageConfig = {
	base: '/',
	auth: '/auth',
	register: '/register',
	setup: SETUP,
	setupOrganization: `${SETUP}/organization`,
	catalog: CATALOG,
	templates: TEMPLATES,
	teams: TEAMS,
	projects: PROJECTS,
	admin: ADMIN,
	users: USERS,
	summaries: SUMMARIES,
	profile: '/profile',
	settings: SETTINGS,
	settingsNotifications: `${SETTINGS}/notifications`,
	settingsLlm: `${SETTINGS}/llm`,

	newService: `${CATALOG}/new`,
	service: (id: string) => `${CATALOG}/${id}`,
	serviceEdit: (id: string) => `${CATALOG}/${id}/edit`,

	newTeam: `${TEAMS}/new`,
	team: (id: string) => `${TEAMS}/${id}`,
	teamEdit: (id: string) => `${TEAMS}/${id}/edit`,

	newProject: `${PROJECTS}/new`,
	project: (id: string) => `${PROJECTS}/${id}`,
	projectEdit: (id: string) => `${PROJECTS}/${id}/edit`,

	newTemplate: `${TEMPLATES}/new`,
	template: (id: string) => `${TEMPLATES}/${id}`,
	templateEdit: (id: string) => `${TEMPLATES}/${id}/edit`,
	templateRun: (id: string) => `${TEMPLATES}/${id}/run`,

	user: (id: string) => `${USERS}/${id}`,

	newSummary: `${SUMMARIES}/new`,
	summary: (id: string) => `${SUMMARIES}/${id}`,

	adminUsers: `${ADMIN}/users`,
	adminOrganization: `${ADMIN}/organization`,
	adminOrganizationNew: `${ADMIN}/organization/new`,
	adminIntegrations: `${ADMIN}/integrations`,
	adminAudit: `${ADMIN}/audit`,
	adminReadme: `${ADMIN}/readme`,
} as const;
