import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { post } from '../lib/api'
import { Navbar } from '../components/Navbar'
const schema = z.object({ first_name: z.string().min(1), last_name: z.string().min(1), email: z.string().email(), password: z.string().min(6) })
type FormData = z.infer<typeof schema>
export default function Page() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) })
  const onSubmit = async (data: FormData) => {
    try { await post('/auth/register', data); alert('Registered - proceed to sign in') } catch (err: any) { alert(err.detail || 'Error') }
  }
  return (
    <div><Navbar /><main className="p-8 flex justify-center"><form onSubmit={handleSubmit(onSubmit)} className="glass p-6 w-full max-w-md"><h2 className="text-2xl font-bold mb-4">Create Account</h2><input {...register('first_name')} placeholder="First name" className="input-field mb-2" />{errors.first_name && <div className="text-sm text-red-500">{errors.first_name.message}</div>}<input {...register('last_name')} placeholder="Last name" className="input-field mb-2" />{errors.last_name && <div className="text-sm text-red-500">{errors.last_name.message}</div>}<input {...register('email')} placeholder="Email" className="input-field mb-2" />{errors.email && <div className="text-sm text-red-500">{errors.email.message}</div>}<input {...register('password')} placeholder="Password" type="password" className="input-field mb-4" />{errors.password && <div className="text-sm text-red-500">{errors.password.message}</div>}<button type="submit" className="btn-primary w-full">Sign up</button></form></main></div>
  )
}