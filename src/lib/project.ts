export const project = {
  name: 'SOVRAN',
  repository: 'https://github.com/Minells/sovran',
  websiteRepository: 'https://github.com/Minells/Sovran-Website',
  releases: 'https://github.com/Minells/sovran/releases',
  description: 'An open-source AI coding agent for VS Code. Connect your local models, self-hosted inference, or company gateway. Read, plan, and build with control over every change.',
};

export const withBase = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
export const source = (path: string) => `${project.repository}/blob/main/${path}`;
