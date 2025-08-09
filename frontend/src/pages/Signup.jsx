import React, { useState } from "react";
import { post } from "../lib/api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({});
  const nav = useNavigate();

  async function submit() {
    try {
      await post("/auth/register", {
        first_name: form.firstName,
        last_name: form.lastName,
        email: form.email,
        password: form.password
      });
      nav("/signin");
    } catch (err) {
      alert(err.detail || "Registration failed");
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="glass p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold">Create account</h2>
        <input className="mt-4 p-3 rounded border w-full" placeholder="First name" onChange={(e)=>setForm({...form, firstName:e.target.value})}/>
        <input className="mt-3 p-3 rounded border w-full" placeholder="Last name" onChange={(e)=>setForm({...form, lastName:e.target.value})}/>
        <input className="mt-3 p-3 rounded border w-full" placeholder="Email" onChange={(e)=>setForm({...form, email:e.target.value})}/>
        <input className="mt-3 p-3 rounded border w-full" placeholder="Password" type="password" onChange={(e)=>setForm({...form, password:e.target.value})}/>
        <button className="mt-6 w-full py-3 bg-primary-500 text-white rounded" onClick={submit}>Sign up</button>
      </div>
    </div>
  );
}