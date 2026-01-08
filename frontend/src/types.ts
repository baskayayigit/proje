export type RoleName = 'ADMIN' | 'COACH' | 'ASSISTANT' | 'CLIENT' | 'GUEST';

export interface Role {
  id: number;
  name: RoleName;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  password?: string;
}

export interface Client {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  goals?: string;
  coach: User;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  startDate?: string;
  coach: User;
}

export interface Tag {
  id: string;
  label: string;
}

export interface Session {
  id: string;
  scheduledAt: string;
  mode?: 'online' | 'in-person';
  notes?: string;
  client: Client;
  program?: Program;
  tags: Tag[];
}

export interface AuthResponse {
  access_token: string;
  user: User;
}
