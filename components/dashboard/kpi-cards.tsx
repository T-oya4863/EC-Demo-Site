"use client"

import { Card, CardContent } from "@/components/ui/card"
import {
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Package,
  Users,
  DollarSign,
} from "lucide-react"
import { cn } from "@/lib/utils"

const kpiData = [
  {
    title: "本日の売上",
    value: "¥127,450",
    change: "+12.5%",
    trend: "up" as const,
    icon: DollarSign,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "注文数",
    value: "24件",
    change: "+8.2%",
    trend: "up" as const,
    icon: ShoppingCart,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    title: "未発送件数",
    value: "7件",
    change: "-3.1%",
    trend: "down" as const,
    icon: Package,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    title: "新規顧客数",
    value: "12人",
    change: "+23.1%",
    trend: "up" as const,
    icon: Users,
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
  },
]

export function KpiCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpiData.map((kpi) => (
        <Card key={kpi.title} className="bg-card border-border">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">{kpi.title}</p>
                <p className="text-2xl font-semibold text-card-foreground">
                  {kpi.value}
                </p>
                <div className="flex items-center gap-1.5">
                  {kpi.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-chart-3" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-chart-3" />
                  )}
                  <span
                    className={cn(
                      "text-sm font-medium",
                      kpi.trend === "up" ? "text-chart-3" : "text-chart-3"
                    )}
                  >
                    {kpi.change}
                  </span>
                  <span className="text-xs text-muted-foreground">前日比</span>
                </div>
              </div>
              <div className={cn("p-3 rounded-lg", kpi.bgColor)}>
                <kpi.icon className={cn("h-5 w-5", kpi.color)} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
