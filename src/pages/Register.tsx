import { useState } from "react";
import { register } from "../api/auth";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  return (
    <div className="max-w-md mx-auto bg-white rounded shadow p-6">
      <h2 className="text-xl font-bold mb-4">Create account</h2>
      {err && <div className="bg-red-50 text-red-700 p-2 rounded mb-3">{err}</div>}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          try { await register(name, email, password); nav("/consultants"); }
          catch (e:any) { setErr(e.message || "Register failed"); }
        }}
        className="space-y-3"
      >
        <input className="border p-2 rounded w-full" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required />
        <input className="border p-2 rounded w-full" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input className="border p-2 rounded w-full" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button className="w-full bg-blue-600 text-white rounded p-2">Create account</button>
      </form>
      <p className="mt-3 text-sm">Already have an account? <Link to="/login" className="text-blue-700 underline">Login</Link></p>
    </div>
  );
}
