import { User, Role, Permission, Project, Template, Component, DataSource, ActivityLog } from './models';

export interface UserRepository {
  findById: (id: number) => Promise<User | null>;
  findAll: () => Promise<User[]>;
  create: (user: Partial<User>) => Promise<User>;
}

export interface ProjectRepository {
  findById: (id: number) => Promise<Project | null>;
  findAll: () => Promise<Project[]>;
  create: (project: Partial<Project>) => Promise<Project>;
}

// Similar interfaces for other models