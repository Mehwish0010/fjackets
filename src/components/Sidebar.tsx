'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'


const nav = [
{ href: '/dashboard', label: 'Overview' },
{ href: '/dashboard/products', label: 'Products' },
{ href: '/dashboard/orders', label: 'Orders' },
{ href: '/dashboard/customers', label: 'Customers' },
{ href: '/dashboard/inventory', label: 'Inventory' },
{ href: '/dashboard/settings', label: 'Settings' },
]


export default function Sidebar() {
const pathname = usePathname()
return (
<aside className="h-full w-64 shrink-0 border-r bg-white/80 backdrop-blur-sm">
<div className="p-4 border-b">
<span className="font-semibold">Jackets Admin</span>
</div>
<nav className="p-2 space-y-1">
{nav.map(item => {
const active = pathname === item.href
return (
<Link key={item.href} href={item.href} className={`block rounded-xl px-3 py-2 text-sm transition ${active ? 'bg-slate-900 text-white' : 'hover:bg-slate-100 text-slate-700'}`}>
{item.label}
</Link>
)
})}
</nav>
</aside>
)
}