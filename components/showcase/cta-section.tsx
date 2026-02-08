"use client"

import {
  Code2,
  Database,
  Globe,
  Layers,
  Paintbrush,
  Sparkles,
  Zap,
} from "lucide-react"

const capabilities = [
  { icon: Sparkles, label: "AI 앱" },
  { icon: Layers, label: "풀스택" },
  { icon: Paintbrush, label: "디자인" },
  { icon: Database, label: "데이터베이스" },
  { icon: Globe, label: "배포" },
  { icon: Code2, label: "타입세이프" },
  { icon: Zap, label: "실시간" },
]

export function CtaSection() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
          지금 바로 시작하세요
        </h2>
        <p className="mx-auto mb-10 max-w-lg text-muted-foreground text-pretty">
          아이디어를 설명하면 v0가 프로덕션 수준의 코드를 생성합니다.
          원하는 것을 채팅창에 입력해보세요.
        </p>

        <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
          {capabilities.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <Icon className="h-4 w-4 text-accent" />
              {label}
            </div>
          ))}
        </div>

        <div className="inline-flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="https://v0.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            v0.dev에서 시작하기
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 3L11 8L6 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <span className="text-sm text-muted-foreground">무료로 시작할 수 있습니다</span>
        </div>
      </div>
    </section>
  )
}
