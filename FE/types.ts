export interface User {
  username: string;
  password: string;
  role: 'admin' | 'lawyer';
  access: string[];
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface AuthError {
  field?: string;
  message: string;
}
