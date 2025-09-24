import { useEffect, useState } from "react";
import { createConsultant, deleteConsultant, listConsultants, updateConsultant, type Consultant } from "../api/consultants";

const VISA = ["Citizen","GC","H1B","H4EAD","L2EAD","OPT","CPT","Other"] as const;
const RATING = ["Good","Neutral","Bad"] as const;

function formatExperience(yrs: number | undefined) {
  if (yrs === undefined || isNaN(Number(yrs))) return "";
  const y = Math.floor(Number(yrs));
  const m = Math.round((Number(yrs) - y) * 12);
  const parts: string[] = [];
  if (y > 0) parts.push(`${y} ${y === 1 ? "yr" : "yrs"}`);
  if (m > 0) parts.push(`${m} ${m === 1 ? "mo" : "mos"}`);
  if (parts.length === 0) return "0 yrs";
  return parts.join(" ");
}

export default function Consultants() {
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<Consultant[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Consultant|undefined>();

  async function reload() { setRows(await listConsultants(query)); }
  useEffect(() => { reload(); }, [query]);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Consultants</h2>
        <div className="flex items-center gap-2">
          <input className="border p-2 rounded" placeholder="Search by any field" value={query} onChange={e=>setQuery(e.target.value)} />
          <button className="px-3 py-2 rounded bg-blue-600 text-white" onClick={()=>{ setEditing(undefined); setOpen(true); }}>Add</button>
        </div>
      </div>

      <div className="overflow-auto border rounded">
        <table className="min-w-[1000px] w-full text-sm">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Experience</th>
              <th className="p-2 border">Tech Stack</th>
              <th className="p-2 border">Avail</th>
              <th className="p-2 border">Location</th>
              <th className="p-2 border">Visa</th>
              <th className="p-2 border">Rating</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Phone</th>
              <th className="p-2 border">Notes</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className="odd:bg-white even:bg-gray-50">
                <td className="p-2 border">{r.name}</td>
                <td className="p-2 border">{formatExperience(r.experienceYears)}</td>
                <td className="p-2 border whitespace-pre-wrap">{r.techStack}</td>
                <td className="p-2 border">{r.available ? "Yes" : "No"}</td>
                <td className="p-2 border">{r.location}</td>
                <td className="p-2 border">{r.visaStatus}</td>
                <td className="p-2 border">{r.rating}</td>
                <td className="p-2 border">{r.email}</td>
                <td className="p-2 border">{r.phone}</td>
                <td className="p-2 border">{r.notes}</td>
                <td className="p-2 border whitespace-nowrap">
                  <button className="px-2 py-1 rounded bg-yellow-500 text-white mr-2" onClick={()=>{ setEditing(r); setOpen(true); }}>Edit</button>
                  <button className="px-2 py-1 rounded bg-red-600 text-white" onClick={async()=>{ if(confirm("Delete?")){ await deleteConsultant(r.id); reload(); } }}>Delete</button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={11} className="p-4 text-center text-gray-500">No consultants. Add one.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/30 grid place-items-center p-4 z-50">
          <div className="bg-white w-full max-w-2xl rounded shadow">
            <div className="px-4 py-3 border-b flex items-center justify-between">
              <h3 className="font-semibold">{editing ? "Edit consultant" : "Add consultant"}</h3>
              <button onClick={()=>setOpen(false)} className="text-sm">✕</button>
            </div>
            <div className="p-4">
              <ConsultantForm
                initial={editing}
                onSubmit={async (values)=>{
                  if (editing) await updateConsultant(editing.id, values);
                  else await createConsultant(values as any);
                  setOpen(false); reload();
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ConsultantForm({ initial, onSubmit }: { initial?: Partial<Consultant>; onSubmit:(v:Partial<Consultant>|Omit<Consultant,"id">)=>Promise<void>; }) {
  const [form, setForm] = useState<Partial<Consultant>>({
    name: initial?.name || "",
    email: initial?.email || "",
    phone: initial?.phone || "",
    experienceYears: initial?.experienceYears ?? 0,
    techStack: initial?.techStack || "",
    available: initial?.available ?? true,
    location: initial?.location || "",
    visaStatus: initial?.visaStatus || undefined,
    rating: initial?.rating || undefined,
    notes: initial?.notes || "",
  });

  const disabled = !form.name || !form.techStack || (Number(form.experienceYears) < 0 || Number(form.experienceYears) > 50);

  return (
    <form onSubmit={(e)=>{ e.preventDefault(); onSubmit(form as any); }} className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <input className="border p-2 rounded" placeholder="Name*" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} required />
      <input className="border p-2 rounded" placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} />
      <input className="border p-2 rounded" placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})} />
      <input className="border p-2 rounded" placeholder="Experience (0-50)*" type="number" min={0} max={50} step={0.1} value={Number(form.experienceYears)} onChange={e=>setForm({...form, experienceYears: Number(e.target.value)})} required />
      <small className="text-gray-500">Experience: {formatExperience(Number(form.experienceYears))}</small>
      <input className="border p-2 rounded" placeholder="Tech Stack (comma-separated)*" value={form.techStack} onChange={e=>setForm({...form, techStack: e.target.value})} required />
      <div className="flex items-center gap-2"><input id="avail" type="checkbox" checked={!!form.available} onChange={e=>setForm({...form, available: e.target.checked})} /><label htmlFor="avail">Available</label></div>
      <input className="border p-2 rounded" placeholder="Location" value={form.location} onChange={e=>setForm({...form, location: e.target.value})} />
      <select className="border p-2 rounded" value={form.visaStatus||""} onChange={e=>setForm({...form, visaStatus: (e.target.value||undefined) as any})}>
        <option value="">Visa Status</option>
        {VISA.map(v=> <option key={v} value={v}>{v}</option>)}
      </select>
      <select className="border p-2 rounded" value={form.rating||""} onChange={e=>setForm({...form, rating: (e.target.value||undefined) as any})}>
        <option value="">Rating</option>
        {RATING.map(v=> <option key={v} value={v}>{v}</option>)}
      </select>
      <input className="border p-2 rounded md:col-span-2" placeholder="Notes" value={form.notes} onChange={e=>setForm({...form, notes: e.target.value})} />
      <div className="md:col-span-2 flex items-center gap-2 justify-end mt-2">
        <button type="submit" disabled={disabled} className="px-3 py-2 rounded bg-blue-600 text-white disabled:opacity-50">Save</button>
      </div>
    </form>
  );
}
