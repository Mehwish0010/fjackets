"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Package, ShoppingCart, Users, AlertTriangle, TrendingUp, BarChart3 } from "lucide-react"

interface KPIData {
  totalProducts: number
  totalOrders: number
  totalCustomers: number
  lowStock: number
}

export default function DashboardPage() {
  const [kpi, setKpi] = useState<KPIData | null>(null)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    async function fetchKpi() {
      try {
        const res = await fetch("/api/admin/metrics", {
          method: "GET",
          credentials: "include", // send cookie
        })

        if (!res.ok) {
          const errData = await res.json()
          throw new Error(errData.error || "Failed to fetch KPIs")
        }

        const data = await res.json()
        setKpi(data)
      } catch (err: any) {
        setError(err.message || "Something went wrong")
      }
    }

    fetchKpi()
  }, [])

  // ✅ Logout function
  async function handleLogout() {
    try {
      await fetch("/api/admin/logout", { method: "POST" })
      router.push("/login") // redirect back to login page
    } catch (err) {
      console.error("Logout failed", err)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card/30 to-background p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Dashboard Overview</h1>
            <p className="text-lg text-muted-foreground">
              Welcome back! Here's what's happening with your jackets store today.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl bg-destructive px-6 py-3 text-sm font-medium text-destructive-foreground shadow-lg transition-all hover:bg-destructive/90 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Logout
          </button>
        </div>

        {error && (
          <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-destructive">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              <span className="font-medium">{error}</span>
            </div>
          </div>
        )}

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Products",
              value: kpi?.totalProducts ?? "—",
              icon: Package,
              gradient: "from-chart-1/20 to-chart-1/5",
              iconColor: "text-chart-1",
            },
            {
              label: "Orders",
              value: kpi?.totalOrders ?? "—",
              icon: ShoppingCart,
              gradient: "from-chart-2/20 to-chart-2/5",
              iconColor: "text-chart-2",
            },
            {
              label: "Customers",
              value: kpi?.totalCustomers ?? "—",
              icon: Users,
              gradient: "from-chart-3/20 to-chart-3/5",
              iconColor: "text-chart-3",
            },
            {
              label: "Low Stock",
              value: kpi?.lowStock ?? "—",
              icon: AlertTriangle,
              gradient: "from-chart-4/20 to-chart-4/5",
              iconColor: "text-chart-4",
            },
          ].map((card) => {
            const IconComponent = card.icon
            return (
              <div
                key={card.label}
                className={`group relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br ${card.gradient} p-6 shadow-sm transition-all hover:shadow-lg hover:shadow-primary/5`}
              >
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
                    <p className="text-3xl font-bold tracking-tight text-foreground">{card.value}</p>
                  </div>
                  <div className={`rounded-xl bg-card/80 p-3 ${card.iconColor}`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                </div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            )
          })}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="group rounded-2xl border border-border/50 bg-card/50 p-8 shadow-sm transition-all hover:shadow-lg hover:shadow-primary/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl bg-chart-1/10 p-3">
                <TrendingUp className="h-6 w-6 text-chart-1" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">Sales Analytics</h2>
                <p className="text-sm text-muted-foreground">Last 30 days performance</p>
              </div>
            </div>
            <div className="flex items-center justify-center h-32 rounded-xl bg-muted/50 border border-dashed border-border">
              <div className="text-center space-y-2">
                <BarChart3 className="h-8 w-8 text-muted-foreground mx-auto" />
                <p className="text-sm text-muted-foreground">Chart coming in Step 2</p>
              </div>
            </div>
          </div>

          <div className="group rounded-2xl border border-border/50 bg-card/50 p-8 shadow-sm transition-all hover:shadow-lg hover:shadow-primary/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl bg-chart-2/10 p-3">
                <Package className="h-6 w-6 text-chart-2" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">Top Jackets</h2>
                <p className="text-sm text-muted-foreground">Best selling products</p>
              </div>
            </div>
            <div className="flex items-center justify-center h-32 rounded-xl bg-muted/50 border border-dashed border-border">
              <div className="text-center space-y-2">
                <Package className="h-8 w-8 text-muted-foreground mx-auto" />
                <p className="text-sm text-muted-foreground">Table coming in Step 2</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
