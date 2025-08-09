import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../store/authStore";

export default function Navbar() {
  const { token, email, logout } = useAuth();
  const nav = useNavigate();

  function handleLogout() {
    logout();
    nav("/");
  }

  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg shadow" />
        <div>
          <div className="font-semibold text-lg">NutriTrack+</div>
          <div className="text-xs text-slate-500">Nutrition insights</div>
        </div>
      </div>
      <div>
        {token ? (
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">{email}</span>
            <button className="px-3 py-2 rounded bg-slate-100" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Link to="/signin" className="text-sm text-primary-700">Sign in</Link>
            <Link to="/signup" className="text-sm px-3 py-2 rounded bg-primary-500 text-white">Sign up</Link>
          </div>
        )}
      </div>
    </nav>
  );
}