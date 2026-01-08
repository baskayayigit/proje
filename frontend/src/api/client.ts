import axios from 'axios';
import { AuthResponse, Client, Program, Role, Session, Tag, User } from '../types';

const api = axios.create({
  baseURL: (import.meta as any).env.VITE_API_URL || 'http://localhost:4000',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/login', { email, password });
    return data;
  },
  register: async (name: string, email: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/register', { name, email, password });
    return data;
  },
};

export const usersApi = {
  list: async (): Promise<User[]> => {
    const { data } = await api.get('/users');
    return data;
  },
  create: async (payload: Partial<User> & { password: string; roleId: number }): Promise<User> => {
    const { data } = await api.post('/users', payload);
    return data;
  },
  update: async (id: string, payload: Partial<User> & { password?: string; roleId?: number }): Promise<User> => {
    const { data } = await api.patch(`/users/${id}`, payload);
    return data;
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/users/${id}`);
    return data;
  },
};

export const rolesApi = {
  list: async (): Promise<Role[]> => {
    const { data } = await api.get('/roles');
    return data;
  },
};

export const clientsApi = {
  list: async (): Promise<Client[]> => {
    const { data } = await api.get('/clients');
    return data;
  },
  create: async (payload: Partial<Client> & { coachId?: string }): Promise<Client> => {
    const { data } = await api.post('/clients', payload);
    return data;
  },
  update: async (id: string, payload: Partial<Client>): Promise<Client> => {
    const { data } = await api.patch(`/clients/${id}`, payload);
    return data;
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/clients/${id}`);
    return data;
  },
};

export const programsApi = {
  list: async (): Promise<Program[]> => {
    const { data } = await api.get('/programs');
    return data;
  },
  create: async (payload: Partial<Program> & { coachId?: string }): Promise<Program> => {
    const { data } = await api.post('/programs', payload);
    return data;
  },
  update: async (id: string, payload: Partial<Program>): Promise<Program> => {
    const { data } = await api.patch(`/programs/${id}`, payload);
    return data;
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/programs/${id}`);
    return data;
  },
};

export const tagsApi = {
  list: async (): Promise<Tag[]> => {
    const { data } = await api.get('/tags');
    return data;
  },
  create: async (label: string): Promise<Tag> => {
    const { data } = await api.post('/tags', { label });
    return data;
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/tags/${id}`);
    return data;
  },
};

export const sessionsApi = {
  list: async (): Promise<Session[]> => {
    const { data } = await api.get('/sessions');
    return data;
  },
  create: async (payload: any): Promise<Session> => {
    const { data } = await api.post('/sessions', payload);
    return data;
  },
  update: async (id: string, payload: any): Promise<Session> => {
    const { data } = await api.patch(`/sessions/${id}`, payload);
    return data;
  },
  remove: async (id: string) => {
    const { data } = await api.delete(`/sessions/${id}`);
    return data;
  },
};
