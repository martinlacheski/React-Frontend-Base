import { appApi } from "@/api/appApi";
import type { AuthResponse } from "../interfaces/auth.response";

export const loginAction = async (
  username: string,
  password: string
): Promise<AuthResponse> => {
  const formData = new FormData();
  formData.append("username", username);
  formData.append("password", password);

  const { data } = await appApi.post<AuthResponse>("/auth/login", formData);

  return data;
};
