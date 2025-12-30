import { apiRequest } from "./client";

export const authApi = {
  verify: (token: string) => apiRequest<{ message?: string }>("/auth/verify", { method: "POST", body: { token } }),

  forgotPassword: (email: string) =>
    apiRequest<{ message?: string }>("/auth/password-reset-request", { method: "POST", body: { email } }),

  resetPassword: (token: string, password: string) =>
    apiRequest<{ message?: string }>("/auth/password-reset-confirm", { method: "POST", body: { token, password } }),
};
