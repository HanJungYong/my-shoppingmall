"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    title: "Essential Knitwear",
    subtitle: "부드러운 캐시미어와 울 블렌드",
    image: "/images/collection-1.jpg",
    alt: "캐시미어 스웨터와 울 코트",
    count: "24 Items",
  },
  {
    title: "Tailored Classics",
    subtitle: "완벽한 실루엣의 테일러드 컬렉션",
    image: "/images/collection-2.jpg",
    alt: "구조적인 블랙 블레이저와 와이드 팬츠",
    count: "18 Items",
  },
  {
    title: "Refined Accessories",
    subtitle: "스타일을 완성하는 프리미엄 액세서리",
    image: "/images/collection-3.jpg",
    alt: "가죽 핸드백, 실크 스카프, 선글라스",
    count: "32 Items",
  },
]

export function CollectionSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="collection" className="bg-secondary px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Featured Collections</p>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-foreground md:text-5xl">
              <span className="text-balance">
                {"이번 시즌의"}
                <br />
                <span className="italic">{"핵심 컬렉션"}</span>
              </span>
            </h2>
          </div>
          <a
            href="/collections/spring-summer-2026"
            className={`hidden items-center gap-2 text-xs tracking-[0.2em] text-foreground uppercase transition-all duration-700 hover:gap-3 md:flex ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            자세히 보기
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3 lg:gap-8">
          {collections.map((item, index) => (
            <div
              key={item.title}
              className={`group cursor-pointer transition-all duration-700 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: isVisible ? `${(index + 1) * 200}ms` : "0ms" }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/10" />
              </div>
              <div className="mt-6">
                <p className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">{item.count}</p>
                <h3 className="mt-1 font-serif text-xl text-foreground">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <a
          href="/collections/spring-summer-2026"
          className="mt-10 flex items-center justify-center gap-2 text-xs tracking-[0.2em] text-foreground uppercase md:hidden"
        >
          자세히 보기
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  )
}
