"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight } from "lucide-react"

export function ContactSection() {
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
    <section ref={sectionRef} id="contact" className="bg-foreground px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <p className="text-xs tracking-[0.3em] text-background/50 uppercase">Get in Touch</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-background md:text-5xl">
              <span className="text-balance">
                {"함께 이야기를"}
                <br />
                <span className="italic">{"나눠보세요"}</span>
              </span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-background/60">
              제품 문의, 협업 제안, 또는 매장 방문 예약까지.
              MAISON 팀이 도와드리겠습니다.
            </p>

            <div className="mt-12 flex flex-col gap-8">
              <div>
                <p className="text-xs tracking-[0.15em] text-background/40 uppercase">Email</p>
                <p className="mt-1 text-background">contact@maison-fashion.com</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.15em] text-background/40 uppercase">Phone</p>
                <p className="mt-1 text-background">+82 2 1234 5678</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.15em] text-background/40 uppercase">Flagship Store</p>
                <p className="mt-1 text-background">서울특별시 강남구 청담동 123-45</p>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div
            className={`transition-all delay-200 duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="mb-2 block text-xs tracking-[0.15em] text-background/40 uppercase">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full border-b border-background/20 bg-transparent pb-3 text-background outline-none transition-colors placeholder:text-background/30 focus:border-background/60"
                  placeholder="성함을 입력해주세요"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-xs tracking-[0.15em] text-background/40 uppercase">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full border-b border-background/20 bg-transparent pb-3 text-background outline-none transition-colors placeholder:text-background/30 focus:border-background/60"
                  placeholder="이메일 주소를 입력해주세요"
                />
              </div>
              <div>
                <label htmlFor="subject" className="mb-2 block text-xs tracking-[0.15em] text-background/40 uppercase">
                  Subject
                </label>
                <select
                  id="subject"
                  className="w-full border-b border-background/20 bg-transparent pb-3 text-background outline-none transition-colors focus:border-background/60"
                  defaultValue=""
                >
                  <option value="" disabled className="text-foreground">문의 유형을 선택해주세요</option>
                  <option value="product" className="text-foreground">제품 문의</option>
                  <option value="collaboration" className="text-foreground">협업 제안</option>
                  <option value="store" className="text-foreground">매장 방문 예약</option>
                  <option value="other" className="text-foreground">기타</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-xs tracking-[0.15em] text-background/40 uppercase">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full resize-none border-b border-background/20 bg-transparent pb-3 text-background outline-none transition-colors placeholder:text-background/30 focus:border-background/60"
                  placeholder="메시지를 입력해주세요"
                />
              </div>
              <button
                type="submit"
                className="group mt-4 inline-flex items-center gap-3 self-start border border-background/30 px-8 py-4 text-xs tracking-[0.2em] text-background uppercase transition-all hover:bg-background hover:text-foreground"
              >
                Send Message
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
