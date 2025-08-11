import React from 'react'
export function PageShell({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen font-sans bg-gradient-to-br from-slate-50 to-slate-100">{children}</div>
}