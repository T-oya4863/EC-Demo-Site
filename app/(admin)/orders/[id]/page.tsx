"use client"

import { use } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  ArrowLeft,
  Truck,
  FileText,
  MapPin,
  Phone,
  User,
  Package,
  CheckCircle2,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Mock order data
const getOrderData = (id: string) => ({
  id,
  status: "未発送",
  statusColor: "warning" as const,
  createdAt: "2024年3月26日 14:32",
  customer: {
    name: "田中 太郎",
    phone: "090-1234-5678",
    email: "tanaka@example.com",
  },
  shipping: {
    postalCode: "〒100-0001",
    address: "東京都千代田区千代田1-1-1",
    building: "サンプルマンション 301号室",
  },
  items: [
    {
      id: "1",
      name: "オーガニックコットンTシャツ",
      variant: "ホワイト / Mサイズ",
      price: 4980,
      quantity: 2,
    },
    {
      id: "2",
      name: "レザーウォレット",
      variant: "ブラウン",
      price: 12800,
      quantity: 1,
    },
  ],
  subtotal: 22760,
  shipping_fee: 500,
  tax: 2326,
  total: 25586,
  payment: {
    method: "クレジットカード",
    status: "決済完了",
  },
})

const statusStyles = {
  warning: "bg-accent/20 text-accent border-accent/30",
  success: "bg-chart-3/20 text-chart-3 border-chart-3/30",
  default: "bg-primary/20 text-primary border-primary/30",
}

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const order = getOrderData(id)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            asChild
            className="text-muted-foreground hover:text-foreground"
          >
            <Link href="/orders">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold text-foreground">
                {order.id}
              </h1>
              <Badge
                variant="outline"
                className={cn(
                  "text-xs font-medium",
                  statusStyles[order.statusColor]
                )}
              >
                {order.status}
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">
              注文日時: {order.createdAt}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="border-border text-card-foreground hover:bg-secondary"
          >
            <FileText className="mr-2 h-4 w-4" />
            納品書を出力
          </Button>
          <Button className="bg-chart-3 text-chart-3-foreground hover:bg-chart-3/90">
            <Truck className="mr-2 h-4 w-4" />
            発送を完了する
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium text-card-foreground flex items-center gap-2">
                <Package className="h-5 w-5 text-muted-foreground" />
                注文商品
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 rounded-lg bg-secondary/30"
                >
                  <div className="w-16 h-16 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <Package className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-card-foreground">
                      {item.name}
                    </p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {item.variant}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm text-muted-foreground">
                        ¥{item.price.toLocaleString()} × {item.quantity}
                      </span>
                      <span className="font-medium text-card-foreground">
                        ¥{(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <Separator className="bg-border" />

              {/* Order Summary */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>小計</span>
                  <span>¥{order.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>送料</span>
                  <span>¥{order.shipping_fee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>消費税</span>
                  <span>¥{order.tax.toLocaleString()}</span>
                </div>
                <Separator className="bg-border my-2" />
                <div className="flex justify-between text-base font-semibold text-card-foreground">
                  <span>合計</span>
                  <span>¥{order.total.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Info */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium text-card-foreground flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-chart-3" />
                決済情報
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                <span className="text-muted-foreground">
                  {order.payment.method}
                </span>
                <Badge
                  variant="outline"
                  className="bg-chart-3/20 text-chart-3 border-chart-3/30"
                >
                  {order.payment.status}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Customer Info */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium text-card-foreground flex items-center gap-2">
                <User className="h-5 w-5 text-muted-foreground" />
                顧客情報
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">氏名</p>
                <p className="font-medium text-card-foreground">
                  {order.customer.name}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">電話番号</p>
                <p className="font-medium text-card-foreground flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  {order.customer.phone}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">メールアドレス</p>
                <p className="font-medium text-card-foreground text-sm">
                  {order.customer.email}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Info */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium text-card-foreground flex items-center gap-2">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                配送先
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {order.shipping.postalCode}
              </p>
              <p className="font-medium text-card-foreground">
                {order.shipping.address}
              </p>
              <p className="text-sm text-card-foreground">
                {order.shipping.building}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
