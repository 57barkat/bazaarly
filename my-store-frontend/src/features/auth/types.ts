export type Role = 'user' | 'admin' | 'superAdmin';

export interface User {
  id: number;
  email: string;
  role: Role;
}

export interface AuthState {
  user: User | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
}
