import api from "./axios";
import type { User } from "../types";

interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export const loginUser = async (email: string, password: string) => {
  const response = await api.post<AuthResponse>("/login", { email, password });
  return response.data;
};

export const registerUser = async (
  name: string,
  email: string,
  password: string,
) => {
  const response = await api.post<AuthResponse>("/register", {
    name,
    email,
    password,
  });
  return response.data;
};
