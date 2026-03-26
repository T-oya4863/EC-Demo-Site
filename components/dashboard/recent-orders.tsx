"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const recentOrders = [
  {
    id: "ORD-2024-001",
    customer: "田中 太郎",
    amount: 15800,
    status: "未発送",
    statusColor: "warning" as const,
  },
  {
    id: "ORD-2024-002",
    customer: "佐藤 花子",
    amount: 8900,
    status: "発送済",
    statusColor: "success" as const,
  },
  {
    id: "ORD-2024-003",
    customer: "鈴木 一郎",
    amount: 23400,
    status: "未発送",
    statusColor: "warning" as const,
  },
  {
    id: "ORD-2024-004",
    customer: "高橋 美咲",
    amount: 12300,
    status: "処理中",
    statusColor: "default" as const,
  },
  {
    id: "ORD-2024-005",
    customer: "山本 健太",
    amount: 45600,
    status: "発送済",
    statusColor: "success" as const,
  },
]

const statusStyles = {
  warning: "bg-accent/20 text-accent border-accent/30",
  success: "bg-chart-3/20 text-chart-3 border-chart-3/30",
  default: "bg-primary/20 text-primary border-primary/30",
}

export function RecentOrders() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium text-card-foreground">
          直近の注文
        </CardTitle>
        <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
          <Link href="/orders">
            すべて見る
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          {recentOrders.map((order) => (
            <Link
              key={order.id}
              href={`/orders/${order.id}`}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
            >
              <div className="space-y-1">
                <p className="text-sm font-medium text-card-foreground">
                  {order.id}
                </p>
                <p className="text-xs text-muted-foreground">{order.customer}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge
                  variant="outline"
                  className={cn(
                    "text-xs font-medium",
                    statusStyles[order.statusColor]
                  )}
                >
                  {order.status}
                </Badge>
                <span className="text-sm font-medium text-card-foreground w-20 text-right">
                  ¥{order.amount.toLocaleString()}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
