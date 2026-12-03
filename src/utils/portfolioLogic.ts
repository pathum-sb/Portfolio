import type { ProjectCaseStudy, ProjectCategory } from '../data/portfolio';

export interface ContactFormValues {
  name: string;
  email: string;
  organization: string;
  message: string;
}

export interface ContactFormValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

const SKILL_ALIASES: Record<string, string[]> = {
  'c++ (arduino)': ['arduino c++', 'c++'],
  'llm integration (groq, gemini)': ['groq', 'gemini'],
  'rag pipelines': ['pgvector', 'gemini', 'groq'],
  'sql': ['postgresql', 'pl/pgsql'],
  'rest apis': ['express.js', 'node.js'],
  'git & github': ['react', 'node.js', 'typescript'],
};

export function filterProjectsByCategory(
  projects: ProjectCaseStudy[],
  category: ProjectCategory
): ProjectCaseStudy[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getCategoryCounts(projects: ProjectCaseStudy[]): Record<ProjectCategory, number> {
  return {
    all: projects.length,
    production: projects.filter((p) => p.category === 'production').length,
    ai: projects.filter((p) => p.category === 'ai').length,
    iot: projects.filter((p) => p.category === 'iot').length,
  };
}

export function findProjectsBySkill(
  projects: ProjectCaseStudy[],
  skill: string
): ProjectCaseStudy[] {
  const normalized = skill.trim().toLowerCase();
  if (!normalized) {
    return [];
  }

  const aliasTerms = SKILL_ALIASES[normalized] ?? [];
  const matchTerms = [normalized, ...aliasTerms];

  return projects.filter((project) => {
    const haystack = [
      ...project.technologies,
      project.title,
      project.summary,
      ...project.highlights,
    ]
      .join(' ')
      .toLowerCase();

    return matchTerms.some((term) => haystack.includes(term));
  });
}

export function validateContactForm(
  values: ContactFormValues
): ContactFormValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail) {
    errors.email = 'Please provide a contact email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 12) {
    errors.message = 'Please include a brief note (at least 12 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getNextAndPrevProject(
  projects: ProjectCaseStudy[],
  activeId: string
): { prev: ProjectCaseStudy | null; next: ProjectCaseStudy | null } {
  const index = projects.findIndex((item) => item.id === activeId);
  if (index === -1 || projects.length < 2) {
    return { prev: null, next: null };
  }
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}
