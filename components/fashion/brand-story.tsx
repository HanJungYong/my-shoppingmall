"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

export function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="bg-background px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section label */}
        <div
          className={`mb-16 transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Our Story</p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Text */}
          <div
            className={`flex flex-col justify-center transition-all delay-200 duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
              <span className="text-balance">
                {"우리의 이야기는"}
                <br />
                <span className="italic">{"한 벌의 옷에서 시작됩니다"}</span>
              </span>
            </h2>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground lg:text-lg">
              2010년 서울에서 시작된 MAISON은 시대를 초월하는 디자인과
              뛰어난 품질을 추구합니다. 우리는 단순히 옷을 만드는 것이 아니라,
              입는 사람의 이야기를 완성하는 패션을 만듭니다.
            </p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground lg:text-lg">
              최고급 원단과 장인 정신으로 탄생하는 MAISON의 컬렉션은
              일상 속에서 특별한 순간을 만들어 드립니다.
              미니멀하면서도 강렬한 존재감 -- 그것이 MAISON의 철학입니다.
            </p>

            <div className="mt-12 flex gap-16">
              <div>
                <span className="font-serif text-4xl text-foreground">15</span>
                <p className="mt-1 text-xs tracking-[0.15em] text-muted-foreground uppercase">Years of Craft</p>
              </div>
              <div>
                <span className="font-serif text-4xl text-foreground">50+</span>
                <p className="mt-1 text-xs tracking-[0.15em] text-muted-foreground uppercase">Global Stores</p>
              </div>
              <div>
                <span className="font-serif text-4xl text-foreground">12</span>
                <p className="mt-1 text-xs tracking-[0.15em] text-muted-foreground uppercase">Countries</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div
            className={`relative transition-all delay-400 duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/brand-story.jpg"
                alt="장인이 정성스럽게 원단을 다루고 있는 모습"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-secondary px-6 py-4 lg:-bottom-6 lg:-left-6 lg:px-8 lg:py-5">
              <p className="font-serif text-sm italic text-foreground lg:text-base">
                {"\"Every stitch tells a story\""}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
