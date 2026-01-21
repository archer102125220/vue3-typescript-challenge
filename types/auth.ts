export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
}

export interface Tokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse {
  user: User;
  tokens: Tokens;
}

export interface AuthState {
  user: User | null;
  loggedIn: boolean;
}

export interface LoginPayload {
  username: string;
  password: string;
}
