import { api, USE_MOCKS } from "./client";

export type Consultant = {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  experienceYears: number;
  techStack: string; // comma-separated
  available: boolean;
  location?: string;
  visaStatus?: "Citizen"|"GC"|"H1B"|"H4EAD"|"L2EAD"|"OPT"|"CPT"|"Other";
  rating?: "Good"|"Neutral"|"Bad";
  notes?: string;
};

export async function listConsultants(q: string) {
  if (USE_MOCKS) return (window as any).__mocks.list(q);
  const { data } = await api.get("/consultants", { params: { q } });
  return data as Consultant[];
}

export async function createConsultant(payload: Omit<Consultant,"id">) {
  if (USE_MOCKS) return (window as any).__mocks.create(payload);
  const { data } = await api.post("/consultants", payload);
  return data as Consultant;
}

export async function updateConsultant(id: string, patch: Partial<Consultant>) {
  if (USE_MOCKS) return (window as any).__mocks.update(id, patch);
  const { data } = await api.put(`/consultants/${id}`, patch);
  return data as Consultant;
}

export async function deleteConsultant(id: string) {
  if (USE_MOCKS) return (window as any).__mocks.remove(id);
  await api.delete(`/consultants/${id}`);
}
