"use client"

import { useState, useEffect } from "react"
import { ArrowDown } from "lucide-react"

const prompts = [
  "AI 챗봇을 만들어주세요",
  "SaaS 대시보드를 디자인해주세요",
  "이커머스 쇼핑몰을 만들어주세요",
  "포트폴리오 사이트를 만들어주세요",
  "실시간 데이터 차트를 보여주세요",
]

export function HeroSection() {
  const [currentPrompt, setCurrentPrompt] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    const prompt = prompts[currentPrompt]

    if (isTyping) {
      if (displayText.length < prompt.length) {
        const timeout = setTimeout(() => {
          setDisplayText(prompt.slice(0, displayText.length + 1))
        }, 60)
        return () => clearTimeout(timeout)
      }
      const timeout = setTimeout(() => setIsTyping(false), 1500)
      return () => clearTimeout(timeout)
    }

    if (displayText.length > 0) {
      const timeout = setTimeout(() => {
        setDisplayText(displayText.slice(0, -1))
      }, 30)
      return () => clearTimeout(timeout)
    }

    setCurrentPrompt((prev) => (prev + 1) % prompts.length)
    setIsTyping(true)
  }, [displayText, isTyping, currentPrompt])

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          v0와 함께 빌드하세요
        </div>

        <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight text-foreground md:text-7xl">
          상상하는 모든 것을
          <br />
          <span className="text-accent">코드로 만들어보세요</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
          대시보드, 랜딩 페이지, AI 챗봇, 이커머스, 차트,
          <br className="hidden md:block" />
          그리고 그 이상의 것들을 v0가 도와드립니다.
        </p>

        <div className="mx-auto mb-12 max-w-xl">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-lg">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1L15 8L8 15L1 8L8 1Z" fill="currentColor" />
              </svg>
            </div>
            <div className="flex-1 text-left">
              <span className="text-foreground">{displayText}</span>
              <span className="animate-pulse text-accent">|</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            document.getElementById("examples")?.scrollIntoView({ behavior: "smooth" })
          }}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          aria-label="아래로 스크롤"
        >
          예제 둘러보기
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </button>
      </div>
    </section>
  )
}
