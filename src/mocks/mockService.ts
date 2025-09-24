import type { Consultant } from "../api/consultants";
const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === "true";

const seed: Consultant[] = [
  { id: "1", name: "Priya K", email: "priya@example.com", phone: "555-0133",
    experienceYears: 6, techStack: "React, Node, AWS", available: true,
    location: "TX", visaStatus: "H1B", rating: "Good", notes: "Frontend lead" }
];

function uid() { return Math.random().toString(36).slice(2, 9); }

export function mockInit() {
  if (!USE_MOCKS) return;
  if (!(window as any).__mocks) {
    let rows: Consultant[] = seed.slice();
    (window as any).__mocks = {
      async list(q: string) {
        const s = (q || "").toLowerCase();
        return rows.filter(r =>
          [r.name, r.email, r.phone, r.techStack, r.location, r.visaStatus, r.rating]
            .filter(Boolean)
            .some(v => String(v).toLowerCase().includes(s))
        );
      },
      async create(payload: Omit<Consultant,"id">) {
        const row = { ...payload, id: uid() } as Consultant;
        rows.unshift(row); return row;
      },
      async update(id: string, patch: Partial<Consultant>) {
        rows = rows.map(r => r.id === id ? { ...r, ...patch } : r);
        return rows.find(r => r.id === id);
      },
      async remove(id: string) { rows = rows.filter(r => r.id !== id); },
      _all() { return rows; }
    };
  }
}
