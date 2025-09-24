import { api, USE_MOCKS } from "./client";

export async function login(email: string, password: string) {
  if (USE_MOCKS) {
    const u = { name: "Demo User", email, token: "mock-token" };
    localStorage.setItem("session", JSON.stringify(u));
    return u;
  }
  const { data } = await api.post("/auth/login", { email, password });
  localStorage.setItem("session", JSON.stringify(data));
  return data;
}

export async function register(name: string, email: string, password: string) {
  if (USE_MOCKS) {
    const u = { name, email, token: "mock-token" };
    localStorage.setItem("session", JSON.stringify(u));
    return u;
  }
  const { data } = await api.post("/auth/register", { name, email, password });
  localStorage.setItem("session", JSON.stringify(data));
  return data;
}
