"use client"

import { useEffect, useRef, useState } from "react"

const values = [
  {
    number: "01",
    title: "Craftsmanship",
    description: "장인 정신을 바탕으로 한 올 한 올, 한 땀 한 땀에 정성을 담습니다. 최고급 원단만을 엄선하여 사용합니다.",
  },
  {
    number: "02",
    title: "Sustainability",
    description: "지속 가능한 패션을 위해 친환경 소재와 공정한 생산 과정을 추구합니다. 환경을 생각하는 것도 아름다움입니다.",
  },
  {
    number: "03",
    title: "Timeless Design",
    description: "트렌드를 넘어서는 시대를 초월한 디자인을 지향합니다. 오래도록 사랑받는 옷을 만듭니다.",
  },
  {
    number: "04",
    title: "Personal Expression",
    description: "각자의 개성을 표현할 수 있는 패션을 제안합니다. 당신만의 스타일을 완성하는 파트너가 되겠습니다.",
  },
]

export function PhilosophySection() {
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
    <section ref={sectionRef} id="philosophy" className="bg-background px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div
          className={`text-center transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Our Philosophy</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
            <span className="text-balance">
              {"우리가 믿는 "}
              <span className="italic">가치</span>
            </span>
          </h2>
        </div>

        <div className="mt-20 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
          {values.map((item, index) => (
            <div
              key={item.number}
              className={`bg-background p-8 transition-all duration-700 lg:p-10 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: isVisible ? `${(index + 1) * 150}ms` : "0ms" }}
            >
              <span className="font-serif text-3xl text-border">{item.number}</span>
              <h3 className="mt-6 font-serif text-xl text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div
          className={`mt-24 text-center transition-all delay-500 duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <blockquote className="mx-auto max-w-3xl">
            <p className="font-serif text-2xl leading-relaxed text-foreground italic md:text-3xl">
              {"\"패션은 단순한 의복이 아닙니다. 그것은 당신이 세상에 전하는 이야기입니다.\""}
            </p>
            <footer className="mt-6">
              <p className="text-sm text-foreground">Kim Seo-yeon</p>
              <p className="text-xs text-muted-foreground">Creative Director, MAISON</p>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
