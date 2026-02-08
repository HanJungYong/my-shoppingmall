"use client"

import { Search, SlidersHorizontal } from "lucide-react"
import { useState } from "react"

interface ProductFiltersProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  priceRange: [number, number]
  onPriceChange: (range: [number, number]) => void
  categories: string[]
  selectedCategory: string
  onCategoryChange: (category: string) => void
  productCount: number
}

export function ProductFilters({
  searchQuery,
  onSearchChange,
  priceRange,
  onPriceChange,
  categories,
  selectedCategory,
  onCategoryChange,
  productCount,
}: ProductFiltersProps) {
  const [showFilters, setShowFilters] = useState(false)

  const formatPrice = (price: number) => {
    return (price / 1000).toFixed(0) + "K"
  }

  const priceRanges = [
    { label: "전체", value: [0, 1000000] as [number, number] },
    { label: "~200,000원", value: [0, 200000] as [number, number] },
    { label: "200,000~400,000원", value: [200000, 400000] as [number, number] },
    { label: "400,000~600,000원", value: [400000, 600000] as [number, number] },
    { label: "600,000원~", value: [600000, 1000000] as [number, number] },
  ]

  return (
    <div className="border-b border-border pb-8">
      {/* Search and Filter Toggle */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" strokeWidth={1.5} />
          <input
            type="text"
            placeholder="제품 검색..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full border border-border bg-background py-3 pl-12 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
          />
        </div>

        {/* Filter Toggle & Count */}
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{productCount}</span>개의 제품
          </p>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 border border-border px-4 py-3 text-xs tracking-[0.2em] uppercase transition-colors hover:bg-secondary"
          >
            <SlidersHorizontal className="h-4 w-4" strokeWidth={1.5} />
            Filter
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-2">
          {/* Categories */}
          <div>
            <h3 className="mb-3 text-xs tracking-[0.2em] text-foreground uppercase">
              카테고리
            </h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => onCategoryChange(category)}
                  className={`border px-4 py-2 text-xs tracking-[0.1em] uppercase transition-colors ${
                    selectedCategory === category
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-foreground hover:bg-secondary"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="mb-3 text-xs tracking-[0.2em] text-foreground uppercase">
              가격대
            </h3>
            <div className="flex flex-wrap gap-2">
              {priceRanges.map((range) => (
                <button
                  key={range.label}
                  onClick={() => onPriceChange(range.value)}
                  className={`border px-4 py-2 text-xs tracking-[0.1em] transition-colors ${
                    priceRange[0] === range.value[0] && priceRange[1] === range.value[1]
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-foreground hover:bg-secondary"
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
