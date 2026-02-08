"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

export function TeamSection() {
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
    <section ref={sectionRef} className="bg-secondary px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <div className="relative aspect-[5/4] overflow-hidden">
              <Image
                src="/images/about-team.jpg"
                alt="MAISON 크리에이티브 팀이 쇼룸에서 미팅하는 모습"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Text */}
          <div
            className={`flex flex-col justify-center transition-all delay-200 duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Our Team</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
              <span className="text-balance">
                {"열정과 창의력으로"}
                <br />
                <span className="italic">{"가득한 사람들"}</span>
              </span>
            </h2>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground lg:text-lg">
              서울, 파리, 밀라노에서 활동하는 120명 이상의 디자이너, 패턴사, 그리고
              크리에이티브 전문가들이 MAISON의 비전을 함께 만들어갑니다.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground lg:text-lg">
              다양한 문화적 배경과 전문성을 가진 팀원들이 협력하여,
              글로벌 시장에서 사랑받는 컬렉션을 탄생시킵니다.
            </p>

            <div className="mt-10 flex flex-wrap gap-6">
              {["Seoul", "Paris", "Milano"].map((city) => (
                <div key={city} className="border border-border px-5 py-3">
                  <p className="text-xs tracking-[0.15em] text-foreground uppercase">{city}</p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">Design Studio</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
