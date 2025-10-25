export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: "admin" | "user" | "moderator";
  createdAt: string;
  updatedAt: string;
}

export interface GitHubAction {
  id: string;
  name: string;
  description: string;
  author: string;
  stars: number;
  downloads: number;
  category: "CI/CD" | "Testing" | "Security" | "Deployment" | "Utilities";
  tags: string[];
  repository: string;
  version: string;
  createdAt: string;
  updatedAt: string;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  content: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedTime: number; // in minutes
  category: string;
  tags: string[];
  author: User;
  likes: number;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  repository: string;
  language: string;
  framework?: string;
  stars: number;
  forks: number;
  issues: number;
  pullRequests: number;
  owner: User;
  contributors: User[];
  workflows: WorkflowRun[];
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowRun {
  id: string;
  name: string;
  status: "success" | "failure" | "pending" | "cancelled";
  conclusion: string;
  branch: string;
  commit: {
    sha: string;
    message: string;
    author: string;
  };
  duration: number;
  createdAt: string;
  completedAt?: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ThemeConfig {
  mode: "light" | "dark" | "system";
  primary: string;
  accent: string;
}
