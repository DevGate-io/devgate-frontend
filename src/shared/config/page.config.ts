const CATALOG = '/catalog';
const TEMPLATES = '/templates';
const TEAMS = '/teams';
const PROJECTS = '/projects';
const SETTINGS = '/settings';
const ADMIN = '/admin';
const USERS = '/users';
const SUMMARIES = '/summaries';
const SETUP = '/setup';

export const CATALOG_SERVICE_PARAMS = {
	tab: 'tab',
	generation: 'generation',
} as const;

export const CATALOG_SERVICE_DOCS_TAB = 'docs';

export const pageConfig = {
	base: '/',
	auth: {
		login: '/auth',
		register: '/register',
	},
	onboarding: {
		setup: SETUP,
		organization: `${SETUP}/organization`,
	},
	catalog: {
		list: CATALOG,
		newService: `${CATALOG}/new`,
		service: (id: string) => `${CATALOG}/${id}`,
		serviceDocs: (id: string, generationId: string) => {
			const query = new URLSearchParams({
				[CATALOG_SERVICE_PARAMS.tab]: CATALOG_SERVICE_DOCS_TAB,
				[CATALOG_SERVICE_PARAMS.generation]: generationId,
			});
			return `${CATALOG}/${encodeURIComponent(id)}?${query}`;
		},
		serviceEdit: (id: string) => `${CATALOG}/${id}/edit`,
	},
	teams: {
		list: TEAMS,
		newTeam: `${TEAMS}/new`,
		team: (id: string) => `${TEAMS}/${id}`,
		teamEdit: (id: string) => `${TEAMS}/${id}/edit`,
	},
	projects: {
		list: PROJECTS,
		newProject: `${PROJECTS}/new`,
		project: (id: string) => `${PROJECTS}/${id}`,
		projectEdit: (id: string) => `${PROJECTS}/${id}/edit`,
	},
	templates: {
		list: TEMPLATES,
		newTemplate: `${TEMPLATES}/new`,
		template: (id: string) => `${TEMPLATES}/${id}`,
		templateEdit: (id: string) => `${TEMPLATES}/${id}/edit`,
		templateRun: (id: string) => `${TEMPLATES}/${id}/run`,
	},
	users: {
		list: USERS,
		user: (id: string) => `${USERS}/${id}`,
		profile: '/profile',
	},
	summaries: {
		list: SUMMARIES,
		newSummary: `${SUMMARIES}/new`,
		summary: (id: string) => `${SUMMARIES}/${id}`,
	},
	settings: {
		home: SETTINGS,
		notifications: `${SETTINGS}/notifications`,
		llm: `${SETTINGS}/llm`,
	},
	admin: {
		home: ADMIN,
		users: `${ADMIN}/users`,
		organization: `${ADMIN}/organization`,
		organizationNew: `${ADMIN}/organization/new`,
		integrations: `${ADMIN}/integrations`,
		audit: `${ADMIN}/audit`,
		readme: `${ADMIN}/readme`,
	},
} as const;
