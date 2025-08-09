import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-6xl font-extrabold text-slate-800">NutriTrack<span className="text-primary-500">+</span></h1>
      <p className="mt-4 text-slate-600 max-w-xl">Fast, reliable calorie lookups powered by USDA data. Sleek UX, audit-grade data.</p>
      <div className="mt-8 flex gap-4">
        <Link to="/signup" className="px-6 py-3 rounded bg-primary-500 text-white">Get started</Link>
        <Link to="/signin" className="px-6 py-3 rounded border border-primary-500 text-primary-700">Sign in</Link>
      </div>
    </div>
  );
}