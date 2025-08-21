export interface User {
  id: string;
  email: string;
  roles: string[];
}

export interface Project {
  id: string;
  name: string;
  templates: string[];
}

export interface Template {
  id: string;
  name: string;
  components: string[];
}

// Add other interfaces as needed