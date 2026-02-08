"use client"

import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden pt-16">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-fashion.jpg"
          alt="Fashion editorial - model in elegant outfit"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/30" />
      </div>

      {/* Content */}
      <div className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-6 text-center">
        <div
          className={`transition-all duration-1000 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="mb-6 text-xs tracking-[0.3em] text-background/80 uppercase">
            2026 Spring / Summer Collection
          </p>
          <h1 className="font-serif text-5xl leading-tight tracking-tight text-background md:text-7xl lg:text-8xl">
            <span className="block text-balance">Timeless Elegance,</span>
            <span className="block text-balance italic">Modern Expression</span>
          </h1>
          <p className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-background/80 lg:text-lg">
            시대를 초월하는 우아함과 현대적 감각이 만나는 곳.
            <br />
            MAISON이 제안하는 새로운 스타일을 만나보세요.
          </p>
        </div>

        <div
          className={`mt-12 transition-all delay-500 duration-1000 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <a
            href="/collections/spring-summer-2026"
            className="group inline-flex items-center gap-3 border border-background/50 bg-background/10 px-8 py-4 text-xs tracking-[0.2em] text-background uppercase backdrop-blur-sm transition-all hover:bg-background hover:text-foreground"
          >
            Explore Collection
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] tracking-[0.3em] text-background/60 uppercase">Scroll</span>
            <div className="h-12 w-px bg-background/30">
              <div className="h-4 w-px animate-pulse bg-background" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
