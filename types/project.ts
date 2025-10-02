export interface ProjectMetrics {
  dailyRequests?: number;
  avgLatencyMs?: number;
  costSavingsPercent?: number;
  uptime?: number;
  concurrentUsers?: number;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  metrics: ProjectMetrics;
  features: string[];
  techStack: string[];
  liveDemoUrl?: string;
  repoUrl?: string;
  images: string[];
  category: string;
  highlighted: boolean;
}

export type ProjectListItem = Pick<
  Project,
  'id' | 'title' | 'shortDescription' | 'metrics' | 'techStack' | 'images' | 'highlighted' | 'liveDemoUrl'
>;
