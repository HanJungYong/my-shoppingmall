"use client"

import { useState, useMemo } from "react"
import { Navigation } from "@/components/fashion/navigation"
import { SiteFooter } from "@/components/fashion/site-footer"
import { ProductCard } from "@/components/fashion/product-card"
import { ProductFilters } from "@/components/fashion/product-filters"

// 더미 제품 데이터
const products = [
  {
    id: 1,
    name: "Cashmere Turtleneck",
    price: 298000,
    category: "Knitwear",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
    description: "부드러운 100% 캐시미어 터틀넥",
    colors: ["Ivory", "Black", "Camel"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 2,
    name: "Wool Blend Coat",
    price: 698000,
    category: "Outerwear",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80",
    description: "클래식한 울 블렌드 코트",
    colors: ["Charcoal", "Navy", "Camel"],
    sizes: ["S", "M", "L"],
  },
  {
    id: 3,
    name: "Tailored Blazer",
    price: 548000,
    category: "Tailored",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
    description: "완벽한 핏의 테일러드 블레이저",
    colors: ["Black", "Navy", "Grey"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 4,
    name: "Wide Leg Trousers",
    price: 348000,
    category: "Tailored",
    image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&q=80",
    description: "우아한 실루엣의 와이드 팬츠",
    colors: ["Black", "Navy", "Ivory"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 5,
    name: "Silk Scarf",
    price: 158000,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
    description: "프리미엄 실크 스카프",
    colors: ["Floral", "Abstract", "Solid"],
    sizes: ["One Size"],
  },
  {
    id: 6,
    name: "Leather Handbag",
    price: 898000,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
    description: "이탈리안 레더 핸드백",
    colors: ["Black", "Tan", "Burgundy"],
    sizes: ["One Size"],
  },
  {
    id: 7,
    name: "Merino Cardigan",
    price: 268000,
    category: "Knitwear",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80",
    description: "메리노 울 가디건",
    colors: ["Cream", "Grey", "Navy"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 8,
    name: "Cotton Shirt",
    price: 198000,
    category: "Shirts",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",
    description: "순면 드레스 셔츠",
    colors: ["White", "Light Blue", "Pink"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 9,
    name: "Pleated Skirt",
    price: 398000,
    category: "Skirts",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&q=80",
    description: "플리츠 미디 스커트",
    colors: ["Black", "Navy", "Beige"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: 10,
    name: "Sunglasses",
    price: 328000,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
    description: "이탈리아 디자이너 선글라스",
    colors: ["Black", "Tortoise", "Gold"],
    sizes: ["One Size"],
  },
  {
    id: 11,
    name: "Linen Dress",
    price: 448000,
    category: "Dresses",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
    description: "순수 리넨 드레스",
    colors: ["White", "Sand", "Olive"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 12,
    name: "Leather Belt",
    price: 148000,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    description: "이탈리안 가죽 벨트",
    colors: ["Black", "Brown", "Tan"],
    sizes: ["S", "M", "L"],
  },
]

export default function CollectionPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000])
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  // 필터링된 제품
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory

      return matchesSearch && matchesPrice && matchesCategory
    })
  }, [searchQuery, priceRange, selectedCategory])

  // 카테고리 목록
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-secondary px-6 pb-16 pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
              2026 Collection
            </p>
            <h1 className="mt-4 font-serif text-5xl tracking-tight text-foreground md:text-6xl lg:text-7xl">
              <span className="block text-balance">Spring / Summer</span>
              <span className="block text-balance italic">2026</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground lg:text-lg">
              시대를 초월하는 우아함과 현대적 감각이 만나는 곳.
              <br />
              새로운 시즌을 위한 특별한 컬렉션을 만나보세요.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          {/* Filters */}
          <ProductFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            productCount={filteredProducts.length}
          />

          {/* Product Grid */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="py-24 text-center">
              <p className="text-sm text-muted-foreground">
                검색 조건에 맞는 제품이 없습니다.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("")
                  setPriceRange([0, 1000000])
                  setSelectedCategory("All")
                }}
                className="mt-4 text-xs tracking-[0.2em] text-foreground uppercase hover:underline"
              >
                필터 초기화
              </button>
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
