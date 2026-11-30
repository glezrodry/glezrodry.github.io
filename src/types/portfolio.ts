export type ProjectCategory = 'all' | 'fullstack' | 'frontend' | 'privacy-pwa';

export interface ProjectContainsRow {
  area: string;
  details: string;
}

export interface ProjectItem {
  id: string;
  order: string;
  title: string;
  subtitle: string;
  featured?: boolean;
  categories: Exclude<ProjectCategory, 'all'>[];
  repoUrl: string;
  liveUrl: string;
  hosting: string;
  statusLabel: string;
  imagePath: string;
  imageAlt: string;
  about: string;
  contains: ProjectContainsRow[];
  stackTokens: string[];
  differentiators: string[];
  previewPolicy: {
    allowIframeByDefault: boolean;
    policySummary: string;
  };
}

export interface ProfileData {
  name: string;
  githubUsername: string;
  repoName: string;
  roleTitle: string;
  targetRoles: string;
  locationLabel: string;
  linkedinUrl: string;
  githubUrl: string;
  heroHeadline: string;
  heroDescription: string;
}
