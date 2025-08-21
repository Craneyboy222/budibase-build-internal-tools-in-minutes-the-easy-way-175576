export interface User {
  id: number;
  username: string;
  email: string;
  roles: Role[];
}

export interface Role {
  id: number;
  name: string;
  permissions: Permission[];
}

export interface Permission {
  id: number;
  name: string;
}

export interface Project {
  id: number;
  name: string;
  templates: Template[];
}

export interface Template {
  id: number;
  name: string;
  components: Component[];
}

export interface Component {
  id: number;
  name: string;
  dataSource: DataSource;
}

export interface DataSource {
  id: number;
  name: string;
}

export interface ActivityLog {
  id: number;
  action: string;
  userId: number;
  timestamp: string;
}