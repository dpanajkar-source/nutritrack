import React, { useState } from "react";
import { post } from "../lib/api";
import { useAuth } from "../store/authStore";
import { useNavigate } from "react-router-dom";

export default function Signin() {
  const [form, setForm] = useState({});
  const { login } = useAuth();
  const nav = useNavigate();

  async function submit() {
    try {
      const res = await post("/auth/login", { email: form.email, password: form.password });
      login({ token: res.token, email: res.user });
      nav("/dashboard");
    } catch (err) {
      alert(err.detail || "Login failed");
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="glass p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold">Welcome back</h2>
        <input className="mt-4 p-3 rounded border w-full" placeholder="Email" onChange={(e)=>setForm({...form, email:e.target.value})}/>
        <input className="mt-3 p-3 rounded border w-full" placeholder="Password" type="password" onChange={(e)=>setForm({...form, password:e.target.value})}/>
        <button className="mt-6 w-full py-3 bg-primary-500 text-white rounded" onClick={submit}>Sign in</button>
      </div>
    </div>
  );
}