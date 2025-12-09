export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
};

export type LoginPayload = {
  phone: string;
  password: string;
};

export type AuthResponse = {
  user: User;
  accessToken: string;
  refreshToken?: string;
};
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  token:string|null;
  checkingAuth: boolean;
}

export type LoginRequest = {
  phone: string;
  password: string;
};

export type LoginUser = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  refreshToken: string;
};

export type LoginResponse = {
  accessToken: string;
  user: LoginUser;
};
