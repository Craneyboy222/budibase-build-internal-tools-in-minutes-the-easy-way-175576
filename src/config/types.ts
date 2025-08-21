export type User = {
  id: string;
  name: string;
  email: string;
  roles: Role[];
};

export type Role = {
  id: string;
  name: string;
  permissions: Permission[];
};

export type Permission = {
  id: string;
  name: string;
};

export type Project = {
  id: string;
  name: string;
  templates: Template[];
};

export type Template = {
  id: string;
  name: string;
  components: Component[];
};

export type Component = {
  id: string;
  type: string;
  dataSourceId: string;
};

export type DataSource = {
  id: string;
  name: string;
  type: string;
};

export type ActivityLog = {
  id: string;
  userId: string;
  action: string;
  timestamp: Date;
};