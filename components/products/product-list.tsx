"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Pencil, Trash2, Package } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Product } from "@/app/(admin)/products/page"

interface ProductListProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}

export function ProductList({ products, onEdit, onDelete }: ProductListProps) {
  return (
    <Card className="bg-card border-border">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                  商品名
                </th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                  カテゴリ
                </th>
                <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                  価格
                </th>
                <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                  在庫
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
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                        <Package className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <span className="font-medium text-card-foreground">
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-muted-foreground">
                      {product.category}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <span className="font-medium text-card-foreground">
                      ¥{product.price.toLocaleString()}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <span
                      className={cn(
                        "font-medium",
                        product.stock === 0
                          ? "text-destructive"
                          : product.stock < 10
                            ? "text-accent"
                            : "text-card-foreground"
                      )}
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-xs font-medium",
                        product.status === "published"
                          ? "bg-chart-3/20 text-chart-3 border-chart-3/30"
                          : "bg-muted text-muted-foreground border-muted"
                      )}
                    >
                      {product.status === "published" ? "公開中" : "下書き"}
                    </Badge>
                  </td>
                  <td className="p-4 text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-card-foreground"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="bg-popover border-border"
                      >
                        <DropdownMenuItem
                          onClick={() => onEdit(product)}
                          className="cursor-pointer"
                        >
                          <Pencil className="mr-2 h-4 w-4" />
                          編集
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onDelete(product.id)}
                          className="cursor-pointer text-destructive focus:text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          削除
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
