export interface User {
  id: number;
  email: string;
  role: 'user' | 'admin' | 'superAdmin';
  createdAt: string;
}

export interface RegisterFields {
  email: string;
  password: string;
}

export interface RegisterResponse {
  id: number;
  email: string;
  role: 'user' | 'admin' | 'superAdmin';
  createdAt: string;
}

export interface RegisterState {
  user: User | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}
