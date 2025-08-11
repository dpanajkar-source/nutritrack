import React, { useState } from 'react'
import { Navbar } from '../components/Navbar'
import { CompactCard } from '../components/CompactCard'
import { useUserStore } from '../store'
import { post } from '../lib/api'
import type { CalorieResult } from '../types'
export default function Page() {
  const [dish, setDish] = useState('')
  const [servings, setServings] = useState(1)
  const [result, setResult] = useState<CalorieResult | null>(null)
  const [loading, setLoading] = useState(false)
  const user = useUserStore((s) => s.email)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await post<CalorieResult>('/get-calories', { user_email: user, dish_name: dish, servings })
      setResult(res)
    } catch (err: any) {
      alert(err.detail || 'Error fetching')
    } finally { setLoading(false) }
  }
  return (
    <div><Navbar /><main className="p-8 flex justify-center"><div className="w-full max-w-2xl"><form onSubmit={handleSubmit} className="glass p-4 mb-6"><div className="flex gap-2"><input className="input-field flex-1" placeholder="Dish name" value={dish} onChange={(e)=>setDish(e.target.value)} /><input className="input-field w-24" type="number" min={1} value={servings} onChange={(e)=>setServings(Number(e.target.value))} /><button className="btn-primary px-4" disabled={loading}>{loading ? '...' : 'Get'}</button></div></form>{result && <CompactCard data={result} />}</div></main></div>
  )
}