import axiosInstance from "@/lib/axiosInstance";
import { LoginCredentials, LoginResponse } from "./types";

export const loginAPI = async (credentials: LoginCredentials) => {
  const response = await axiosInstance.post<LoginResponse>(
    "/auth/login",
    credentials
  );
  return response.data;
};

export const logoutAPI = async () => {
  return await axiosInstance.post("/auth/logout");
};
