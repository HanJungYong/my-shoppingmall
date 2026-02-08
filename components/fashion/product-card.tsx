"use client"

import Image from "next/image"
import { useState } from "react"
import { ShoppingBag } from "lucide-react"

interface Product {
  id: number
  name: string
  price: number
  category: string
  image: string
  description: string
  colors: string[]
  sizes: string[]
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("ko-KR", {
      style: "currency",
      currency: "KRW",
    }).format(price)
  }

  return (
    <div
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/10" />
        
        {/* Quick Add Button */}
        <div
          className={`absolute inset-x-0 bottom-0 flex items-center justify-center bg-background/90 py-4 backdrop-blur-sm transition-all duration-300 ${
            isHovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
          }`}
        >
          <button
            className="flex items-center gap-2 border border-foreground px-6 py-2 text-xs tracking-[0.2em] text-foreground uppercase transition-colors hover:bg-foreground hover:text-background"
            onClick={(e) => {
              e.stopPropagation()
              // 장바구니 추가 기능은 나중에 구현
              alert(`"${product.name}" 제품이 장바구니에 추가되었습니다 (기능 구현 예정)`)
            }}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            Add to Bag
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4">
        <p className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
          {product.category}
        </p>
        <h3 className="mt-1 font-serif text-lg text-foreground group-hover:text-muted-foreground transition-colors">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>
        <p className="mt-2 text-base font-medium text-foreground">
          {formatPrice(product.price)}
        </p>
        
        {/* Colors */}
        <div className="mt-3 flex gap-2">
          {product.colors.slice(0, 3).map((color, index) => (
            <div
              key={index}
              className="h-4 w-4 rounded-full border border-border bg-secondary"
              title={color}
            />
          ))}
          {product.colors.length > 3 && (
            <span className="text-[10px] text-muted-foreground">
              +{product.colors.length - 3}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
