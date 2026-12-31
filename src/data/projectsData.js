import { resumeData } from './resumeData';
import { projectMocksMap } from './projectMocks';
import userProfileJson from '../../userProfileData.json';

export { projectMocksMap };

const repositories = userProfileJson?.userProfileData?.github?.repositories || [];

const repoByName = new Map(repositories.map((repo) => [repo.name, repo]));

const primaryRepoNames = new Set(resumeData.primaryProjects.map((project) => project.repoName));

/**
 * The 5 primary showcase projects from the latest resume,
 * enriched with verified GitHub repository metadata and screenshot mappings.
 */
export const primaryProjects = resumeData.primaryProjects.map((project, index) => {
  const repo = repoByName.get(project.repoName) || {};
  const mock = projectMocksMap[project.repoName] || {};

  return {
    ...project,
    order: index + 1,
    featured: true,
    url: project.repoUrl || repo.url,
    filterCategory: repo.filterCategory || project.category,
    languages: repo.languages || {},
    languageBytes: repo.languageBytes || {},
    pushed_at: repo.pushed_at || null,
    stargazers_count: repo.stargazers_count ?? 0,
    image: mock.image || null,
    fit: mock.fit || 'cover',
    position: mock.position || 'center',
    screenshots: mock.screenshots || [],
    tags: mock.tags || project.stack,
  };
});

/**
 * All GitHub repositories for the /projects archive view,
 * keeping primary resume projects clearly flagged.
 */
export const archiveProjects = repositories.map((repo) => {
  const mock = projectMocksMap[repo.name] || {};
  const resumeMatch = resumeData.primaryProjects.find((p) => p.repoName === repo.name);

  return {
    ...repo,
    isPrimaryResumeProject: primaryRepoNames.has(repo.name),
    slug: resumeMatch?.slug || repo.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    image: mock.image || null,
    fit: mock.fit || 'cover',
    position: mock.position || 'center',
    screenshots: mock.screenshots || [],
    tags: mock.tags || [],
    highlights: resumeMatch?.highlights || [],
    metrics: resumeMatch?.metrics || [],
  };
});
