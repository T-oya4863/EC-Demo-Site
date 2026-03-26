"use client"

import { useState } from "react"
import { ProductList } from "@/components/products/product-list"
import { ProductForm } from "@/components/products/product-form"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export type Product = {
  id: string
  name: string
  price: number
  stock: number
  category: string
  status: "published" | "draft"
  image?: string
}

const initialProducts: Product[] = [
  {
    id: "1",
    name: "オーガニックコットンTシャツ",
    price: 4980,
    stock: 150,
    category: "衣類",
    status: "published",
  },
  {
    id: "2",
    name: "レザーウォレット",
    price: 12800,
    stock: 45,
    category: "アクセサリー",
    status: "published",
  },
  {
    id: "3",
    name: "ステンレスボトル 500ml",
    price: 3200,
    stock: 200,
    category: "生活雑貨",
    status: "published",
  },
  {
    id: "4",
    name: "ワイヤレスイヤホン",
    price: 8900,
    stock: 0,
    category: "電子機器",
    status: "draft",
  },
  {
    id: "5",
    name: "アロマディフューザー",
    price: 6500,
    stock: 32,
    category: "生活雑貨",
    status: "published",
  },
]

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  const handleSaveProduct = (product: Omit<Product, "id">) => {
    if (editingProduct) {
      setProducts(
        products.map((p) =>
          p.id === editingProduct.id ? { ...product, id: editingProduct.id } : p
        )
      )
    } else {
      setProducts([
        ...products,
        { ...product, id: `${Date.now()}` },
      ])
    }
    setIsDialogOpen(false)
    setEditingProduct(null)
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setIsDialogOpen(true)
  }

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">商品管理</h1>
          <p className="text-muted-foreground mt-1">
            商品の登録・編集・在庫管理を行います
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open)
          if (!open) setEditingProduct(null)
        }}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              新規商品
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-card-foreground">
                {editingProduct ? "商品を編集" : "新規商品を登録"}
              </DialogTitle>
            </DialogHeader>
            <ProductForm
              product={editingProduct}
              onSave={handleSaveProduct}
              onCancel={() => {
                setIsDialogOpen(false)
                setEditingProduct(null)
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Product List */}
      <ProductList
        products={products}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
      />
    </div>
  )
}
