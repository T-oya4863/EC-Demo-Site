"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Upload, X, ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Product } from "@/app/(admin)/products/page"

interface ProductFormProps {
  product?: Product | null
  onSave: (product: Omit<Product, "id">) => void
  onCancel: () => void
}

const categories = [
  "衣類",
  "アクセサリー",
  "生活雑貨",
  "電子機器",
  "食品",
  "書籍",
]

export function ProductForm({ product, onSave, onCancel }: ProductFormProps) {
  const [name, setName] = useState(product?.name || "")
  const [price, setPrice] = useState(product?.price?.toString() || "")
  const [stock, setStock] = useState(product?.stock?.toString() || "")
  const [category, setCategory] = useState(product?.category || "")
  const [status, setStatus] = useState<"published" | "draft">(
    product?.status || "draft"
  )
  const [isDragging, setIsDragging] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file && file.type.startsWith("image/")) {
        const reader = new FileReader()
        reader.onloadend = () => {
          setImagePreview(reader.result as string)
        }
        reader.readAsDataURL(file)
      }
    },
    []
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      name,
      price: parseInt(price) || 0,
      stock: parseInt(stock) || 0,
      category,
      status,
      image: imagePreview || undefined,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Image Upload */}
      <div className="space-y-2">
        <Label className="text-card-foreground">商品画像</Label>
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "relative border-2 border-dashed rounded-lg p-6 transition-colors",
            isDragging
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/50",
            imagePreview && "p-2"
          )}
        >
          {imagePreview ? (
            <div className="relative">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-48 object-cover rounded-lg"
              />
              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="absolute top-2 right-2 h-8 w-8"
                onClick={() => setImagePreview(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <label className="flex flex-col items-center gap-3 cursor-pointer">
              <div className="p-3 rounded-full bg-secondary">
                <Upload className="h-6 w-6 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-card-foreground">
                  画像をドラッグ＆ドロップ
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  またはクリックして選択
                </p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="sr-only"
              />
            </label>
          )}
        </div>
      </div>

      {/* Product Name */}
      <div className="space-y-2">
        <Label htmlFor="name" className="text-card-foreground">
          商品名
        </Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="商品名を入力"
          className="bg-input border-border text-card-foreground placeholder:text-muted-foreground"
          required
        />
      </div>

      {/* Price and Stock */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="price" className="text-card-foreground">
            価格（円）
          </Label>
          <Input
            id="price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0"
            className="bg-input border-border text-card-foreground placeholder:text-muted-foreground"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="stock" className="text-card-foreground">
            在庫数
          </Label>
          <Input
            id="stock"
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="0"
            className="bg-input border-border text-card-foreground placeholder:text-muted-foreground"
            required
          />
        </div>
      </div>

      {/* Category */}
      <div className="space-y-2">
        <Label className="text-card-foreground">カテゴリ</Label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="bg-input border-border text-card-foreground">
            <SelectValue placeholder="カテゴリを選択" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Status Toggle */}
      <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
        <div className="space-y-0.5">
          <Label className="text-card-foreground">公開ステータス</Label>
          <p className="text-xs text-muted-foreground">
            {status === "published"
              ? "この商品は公開されています"
              : "この商品は下書き状態です"}
          </p>
        </div>
        <Switch
          checked={status === "published"}
          onCheckedChange={(checked) =>
            setStatus(checked ? "published" : "draft")
          }
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="border-border text-card-foreground hover:bg-secondary"
        >
          キャンセル
        </Button>
        <Button
          type="submit"
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {product ? "更新する" : "登録する"}
        </Button>
      </div>
    </form>
  )
}
