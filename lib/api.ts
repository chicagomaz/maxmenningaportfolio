import type { Project, ProjectListItem } from '@/types/project';
import projectsData from '@/public/data/projects.json';

// Simulate edge caching with in-memory cache
let projectsCache: Project[] | null = null;
let cacheTimestamp = 0;
const CACHE_TTL = 60000; // 60 seconds

/**
 * Get all projects with optional caching
 * Simulates Edge Function behavior
 */
export async function getProjects(): Promise<ProjectListItem[]> {
  const now = Date.now();

  // Check cache validity
  if (projectsCache && (now - cacheTimestamp) < CACHE_TTL) {
    return projectsCache.map(p => ({
      id: p.id,
      title: p.title,
      shortDescription: p.shortDescription,
      metrics: p.metrics,
      techStack: p.techStack,
      images: p.images,
      highlighted: p.highlighted,
      liveDemoUrl: p.liveDemoUrl,
    }));
  }

  // Refresh cache
  projectsCache = projectsData as Project[];
  cacheTimestamp = now;

  return projectsCache.map(p => ({
    id: p.id,
    title: p.title,
    shortDescription: p.shortDescription,
    metrics: p.metrics,
    techStack: p.techStack,
    images: p.images,
    highlighted: p.highlighted,
    liveDemoUrl: p.liveDemoUrl,
  }));
}

/**
 * Get a single project by ID with ISR-style revalidation
 */
export async function getProjectById(id: string): Promise<Project | null> {
  const projects = projectsData as Project[];
  const project = projects.find(p => p.id === id);
  return project || null;
}

/**
 * Get featured/highlighted projects
 */
export async function getFeaturedProjects(): Promise<ProjectListItem[]> {
  const projects = await getProjects();
  return projects.filter(p => p.highlighted);
}
