import { KpiCards } from "@/components/dashboard/kpi-cards"
import { RecentOrders } from "@/components/dashboard/recent-orders"
import { SalesChart } from "@/components/dashboard/sales-chart"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">ダッシュボード</h1>
        <p className="text-muted-foreground mt-1">
          ストアのパフォーマンスを一目で確認できます
        </p>
      </div>

      {/* KPI Cards */}
      <KpiCards />

      {/* Charts and Orders Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <SalesChart />
        <RecentOrders />
      </div>
    </div>
  )
}
