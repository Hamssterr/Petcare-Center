import { IGetMeResponse, ILoginRequest, ILoginResponse } from "@/types/auth";
import http from "../http";

export const login = (data: ILoginRequest) => {
  return http.post<ILoginResponse>("/auth/login", data);
};

export const getMe = () => {
  return http.get<IGetMeResponse>("/auth/me");
};

export const logoutApi = () => {
  return http.post("/auth/logout");
};
