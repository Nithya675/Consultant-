import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Consultants from "./pages/Consultants";
import { mockInit } from "./mocks/mockService";

function useSession() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  useEffect(() => {
    const raw = localStorage.getItem("session");
    setUser(raw ? JSON.parse(raw) : null);
  }, []);
  return { user, setUser };
}

function Protected({ children }: { children: JSX.Element }) {
  const raw = localStorage.getItem("session");
  if (!raw) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  useEffect(() => { mockInit(); }, []);
  const { user } = useSession();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-semibold">Consultant Tracker</Link>
          <nav className="flex items-center gap-4 text-sm">
            {user && <Link to="/consultants">Consultants</Link>}
            {user ? (
              <button
                className="px-3 py-1 rounded bg-gray-200"
                onClick={() => { localStorage.removeItem("session"); location.href = "/login"; }}
              >
                Logout
              </button>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="p-4">
        <Routes>
          <Route path="/" element={<Navigate to="/consultants" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/consultants" element={<Protected><Consultants /></Protected>} />
          <Route path="*" element={<div className="p-6">Not Found</div>} />
        </Routes>
      </main>
    </div>
  );
}

