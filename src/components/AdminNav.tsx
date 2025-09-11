'use client'
import { useRouter } from 'next/navigation'
import { clearToken } from '@/lib/adminAuth'


export default function Navbar() {
const router = useRouter()
return (
<header className="h-14 border-b bg-white/70 backdrop-blur-sm">
<div className="container-p h-full flex items-center justify-between">
<div className="text-sm text-slate-500">Admin Panel</div>
<div className="flex items-center gap-2">
<button
onClick={() => router.push('/dashboard')}
className="text-sm px-3 py-1.5 rounded-xl hover:bg-slate-100"
>Dashboard</button>
<button
onClick={() => { clearToken(); router.replace('/login') }}
className="text-sm px-3 py-1.5 rounded-xl bg-slate-900 text-white hover:opacity-90"
>Logout</button>
</div>
</div>
</header>
)
}