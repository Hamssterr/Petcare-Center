import { Role, User } from "./user";

export interface AuthState {
  accessToken: string | null;
  user: User | null;
  setAuth: (token: string | null, user?: User | null) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface ILoginResponse {
  success: boolean;
  message: string;
  accessToken: string;
}

export interface IMeData {
  id: string;
  name: string;
  email: string;
  image: string | null;
  provider: string;
  providerId: string | null;
  role: Role;
  createdAt: string;
  updatedAt: string;
}

export interface IGetMeResponse {
  success: boolean;
  message: string;
  data: IMeData;
}
