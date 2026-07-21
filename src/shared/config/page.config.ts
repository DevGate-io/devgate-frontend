const CATALOG = '/catalog';
const TEMPLATES = '/templates';
const TEAMS = '/teams';
const PROJECTS = '/projects';
const ADMIN = '/admin';
const USERS = '/users';

export const pageConfig = {
	base: '/',
	auth: '/auth',
	catalog: CATALOG,
	templates: TEMPLATES,
	teams: TEAMS,
	projects: PROJECTS,
	admin: ADMIN,
	users: USERS,
	profile: '/profile',

	newService: `${CATALOG}/new`,
	service: (id: string) => `${CATALOG}/${id}`,
	serviceEdit: (id: string) => `${CATALOG}/${id}/edit`,

	newTeam: `${TEAMS}/new`,
	team: (id: string) => `${TEAMS}/${id}`,
	teamEdit: (id: string) => `${TEAMS}/${id}/edit`,

	newProject: `${PROJECTS}/new`,
	project: (id: string) => `${PROJECTS}/${id}`,
	projectEdit: (id: string) => `${PROJECTS}/${id}/edit`,

	template: (id: string) => `${TEMPLATES}/${id}`,
	templateRun: (id: string) => `${TEMPLATES}/${id}/run`,

	user: (id: string) => `${USERS}/${id}`,

	adminUsers: `${ADMIN}/users`,
	adminIntegrations: `${ADMIN}/integrations`,
	adminAudit: `${ADMIN}/audit`,
} as const;
