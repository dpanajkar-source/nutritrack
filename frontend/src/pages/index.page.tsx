import React from 'react'
import { Navbar } from '../components/Navbar'
export default function Page() {
  return (
    <div>
      <Navbar />
      <main className="p-8">
        <h1 className="text-4xl font-bold mb-4">NutriTrack+</h1>
        <p className="text-gray-600">Server-side rendered React + Vite minimal app.</p>
      </main>
    </div>
  )
}