"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, Eye } from "lucide-react"
import { cn } from "@/lib/utils"

const orders = [
  {
    id: "ORD-2024-001",
    customer: "田中 太郎",
    email: "tanaka@example.com",
    amount: 15800,
    status: "未発送",
    statusColor: "warning" as const,
    date: "2024-03-26 14:32",
    items: 2,
  },
  {
    id: "ORD-2024-002",
    customer: "佐藤 花子",
    email: "sato@example.com",
    amount: 8900,
    status: "発送済",
    statusColor: "success" as const,
    date: "2024-03-26 12:15",
    items: 1,
  },
  {
    id: "ORD-2024-003",
    customer: "鈴木 一郎",
    email: "suzuki@example.com",
    amount: 23400,
    status: "未発送",
    statusColor: "warning" as const,
    date: "2024-03-26 10:45",
    items: 3,
  },
  {
    id: "ORD-2024-004",
    customer: "高橋 美咲",
    email: "takahashi@example.com",
    amount: 12300,
    status: "処理中",
    statusColor: "default" as const,
    date: "2024-03-25 18:20",
    items: 2,
  },
  {
    id: "ORD-2024-005",
    customer: "山本 健太",
    email: "yamamoto@example.com",
    amount: 45600,
    status: "発送済",
    statusColor: "success" as const,
    date: "2024-03-25 15:10",
    items: 4,
  },
  {
    id: "ORD-2024-006",
    customer: "伊藤 真由美",
    email: "ito@example.com",
    amount: 7800,
    status: "キャンセル",
    statusColor: "destructive" as const,
    date: "2024-03-25 11:05",
    items: 1,
  },
  {
    id: "ORD-2024-007",
    customer: "渡辺 大輔",
    email: "watanabe@example.com",
    amount: 19200,
    status: "発送済",
    statusColor: "success" as const,
    date: "2024-03-24 16:40",
    items: 2,
  },
]

const statusStyles = {
  warning: "bg-accent/20 text-accent border-accent/30",
  success: "bg-chart-3/20 text-chart-3 border-chart-3/30",
  default: "bg-primary/20 text-primary border-primary/30",
  destructive: "bg-destructive/20 text-destructive border-destructive/30",
}

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">注文管理</h1>
        <p className="text-muted-foreground mt-1">
          注文の確認・発送管理を行います
        </p>
      </div>

      {/* Filters */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="注文番号・顧客名で検索"
                className="pl-9 bg-input border-border text-card-foreground placeholder:text-muted-foreground"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-full sm:w-[180px] bg-input border-border text-card-foreground">
                <SelectValue placeholder="ステータス" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="all">すべて</SelectItem>
                <SelectItem value="pending">未発送</SelectItem>
                <SelectItem value="processing">処理中</SelectItem>
                <SelectItem value="shipped">発送済</SelectItem>
                <SelectItem value="cancelled">キャンセル</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium text-card-foreground">
            注文一覧
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                    注文番号
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                    顧客
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                    日時
                  </th>
                  <th className="text-center p-4 text-sm font-medium text-muted-foreground">
                    商品数
                  </th>
                  <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                    金額
                  </th>
                  <th className="text-center p-4 text-sm font-medium text-muted-foreground">
                    ステータス
                  </th>
                  <th className="text-center p-4 text-sm font-medium text-muted-foreground">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors"
                  >
                    <td className="p-4">
                      <span className="font-medium text-card-foreground">
                        {order.id}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium text-card-foreground">
                          {order.customer}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {order.email}
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-muted-foreground">
                        {order.date}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-sm text-card-foreground">
                        {order.items}点
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <span className="font-medium text-card-foreground">
                        ¥{order.amount.toLocaleString()}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-xs font-medium",
                          statusStyles[order.statusColor]
                        )}
                      >
                        {order.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        asChild
                        className="text-muted-foreground hover:text-card-foreground"
                      >
                        <Link href={`/orders/${order.id}`}>
                          <Eye className="mr-1 h-4 w-4" />
                          詳細
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
