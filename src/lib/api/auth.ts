import { apiGet, apiPost, apiPut } from "./client";
import type { UserDTO } from "./types";

export type LoginResponse = { user: UserDTO; token: string };
export type RegisterResponse = {
  id: number;
  email: string;
  full_name: string;
  token: string;
};

export function login(email: string, password: string) {
  return apiPost<LoginResponse>("/auth/login", { email, password });
}

export function register(input: {
  full_name: string;
  email: string;
  password: string;
  phone?: string;
}) {
  return apiPost<RegisterResponse>("/auth/register", input);
}

export function logout() {
  return apiPost<null>("/auth/logout");
}

export function me() {
  return apiGet<UserDTO>("/auth/me");
}

export function updateProfile(input: { full_name: string; phone?: string }) {
  return apiPut<UserDTO>("/auth/profile", input);
}

export function changePassword(input: {
  current_password: string;
  new_password: string;
}) {
  return apiPut<null>("/auth/change-password", input);
}

export function forgotPassword(email: string) {
  return apiPost<null>("/auth/forgot-password", { email });
}

export function resetPassword(input: { token: string; new_password: string }) {
  return apiPost<null>("/auth/reset-password", input);
}
