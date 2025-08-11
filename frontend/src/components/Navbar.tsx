import React from 'react'
export const Navbar: React.FC = () => (
  <nav className="w-full p-4 flex justify-between items-center">
    <div className="flex items-center gap-3"><div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg" /><div className="font-semibold text-lg">NutriTrack+</div></div>
    <div className="flex gap-3"><a href="/signup" className="text-sm text-primary-700">Sign up</a><a href="/dashboard" className="text-sm px-3 py-2 rounded bg-primary-500 text-white">Dashboard</a></div>
  </nav>
)