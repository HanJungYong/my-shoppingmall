"use client"

import { useState, useEffect } from "react"

export function DashboardPreview() {
  const [values, setValues] = useState([65, 40, 80, 55, 70, 45, 90])

  useEffect(() => {
    const interval = setInterval(() => {
      setValues((prev) => prev.map(() => Math.floor(Math.random() * 60) + 30))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex h-full w-full flex-col gap-2 p-4">
      <div className="flex items-center gap-2 mb-1">
        <div className="h-2 w-2 rounded-full bg-accent" />
        <div className="h-2 w-16 rounded bg-muted-foreground/30" />
        <div className="ml-auto h-2 w-8 rounded bg-accent/40" />
      </div>
      <div className="flex flex-1 items-end gap-1.5 px-2">
        {values.map((v, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-accent/70 transition-all duration-700"
            style={{ height: `${v}%` }}
          />
        ))}
      </div>
      <div className="flex gap-2">
        <div className="h-6 flex-1 rounded bg-secondary" />
        <div className="h-6 flex-1 rounded bg-secondary" />
        <div className="h-6 flex-1 rounded bg-secondary" />
      </div>
    </div>
  )
}

export function ChatbotPreview() {
  const [dots, setDots] = useState(1)

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev % 3) + 1)
    }, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex h-full w-full flex-col gap-2 p-4">
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <div className="h-5 w-5 rounded-full bg-accent/60" />
        <div className="h-2 w-16 rounded bg-muted-foreground/30" />
      </div>
      <div className="flex flex-col gap-2 flex-1">
        <div className="self-end rounded-lg rounded-br-sm bg-accent/20 px-3 py-1.5">
          <div className="h-2 w-20 rounded bg-muted-foreground/40" />
        </div>
        <div className="self-start rounded-lg rounded-bl-sm bg-secondary px-3 py-1.5">
          <div className="h-2 w-28 rounded bg-muted-foreground/30" />
        </div>
        <div className="self-end rounded-lg rounded-br-sm bg-accent/20 px-3 py-1.5">
          <div className="h-2 w-16 rounded bg-muted-foreground/40" />
        </div>
        <div className="self-start rounded-lg rounded-bl-sm bg-secondary px-3 py-2">
          <span className="text-xs text-muted-foreground">
            {".".repeat(dots)}
          </span>
        </div>
      </div>
      <div className="flex gap-2">
        <div className="h-7 flex-1 rounded-lg bg-secondary" />
        <div className="h-7 w-7 rounded-lg bg-accent/30" />
      </div>
    </div>
  )
}

export function EcommercePreview() {
  return (
    <div className="flex h-full w-full flex-col gap-2 p-4">
      <div className="flex gap-2 flex-1">
        <div className="flex-1 rounded-lg bg-secondary flex items-center justify-center">
          <div className="h-12 w-12 rounded bg-accent/20" />
        </div>
        <div className="flex flex-1 flex-col gap-1.5 justify-center">
          <div className="h-2 w-full rounded bg-muted-foreground/30" />
          <div className="h-2 w-3/4 rounded bg-muted-foreground/20" />
          <div className="h-3 w-12 rounded bg-accent/50 mt-1" />
          <div className="flex gap-1 mt-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-2 w-2 rounded-full bg-accent/40" />
            ))}
          </div>
        </div>
      </div>
      <div className="h-8 rounded-lg bg-accent/80 flex items-center justify-center">
        <div className="h-2 w-16 rounded bg-accent-foreground/50" />
      </div>
    </div>
  )
}

export function LandingPagePreview() {
  return (
    <div className="flex h-full w-full flex-col gap-2 p-4">
      <div className="flex items-center justify-between">
        <div className="h-3 w-10 rounded bg-accent/50" />
        <div className="flex gap-2">
          <div className="h-2 w-6 rounded bg-muted-foreground/20" />
          <div className="h-2 w-6 rounded bg-muted-foreground/20" />
          <div className="h-2 w-6 rounded bg-muted-foreground/20" />
        </div>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-2">
        <div className="h-3 w-32 rounded bg-foreground/50" />
        <div className="h-2 w-40 rounded bg-muted-foreground/30" />
        <div className="mt-2 flex gap-2">
          <div className="h-6 w-16 rounded-lg bg-accent/70" />
          <div className="h-6 w-16 rounded-lg border border-border bg-transparent" />
        </div>
      </div>
      <div className="flex gap-2">
        <div className="h-10 flex-1 rounded bg-secondary" />
        <div className="h-10 flex-1 rounded bg-secondary" />
        <div className="h-10 flex-1 rounded bg-secondary" />
      </div>
    </div>
  )
}

export function ChartPreview() {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => (prev + 1) % 100)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const points = Array.from({ length: 12 }, (_, i) => {
    const x = (i / 11) * 100
    const y = 50 + Math.sin(((i + offset) * Math.PI) / 6) * 30
    return `${x},${100 - y}`
  })

  return (
    <div className="flex h-full w-full flex-col gap-2 p-4">
      <div className="flex items-center gap-2 mb-1">
        <div className="h-2 w-20 rounded bg-muted-foreground/30" />
        <div className="ml-auto flex gap-1">
          <div className="h-2 w-2 rounded-full bg-accent/60" />
          <div className="h-2 w-2 rounded-full bg-chart-2" />
        </div>
      </div>
      <div className="flex-1 flex items-center">
        <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none">
          <polyline
            points={points.join(" ")}
            fill="none"
            stroke="hsl(var(--accent))"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={`0,100 ${points.join(" ")} 100,100`}
            fill="hsl(var(--accent))"
            opacity="0.1"
          />
        </svg>
      </div>
      <div className="flex justify-between">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
          <span key={d} className="text-[8px] text-muted-foreground/50">{d}</span>
        ))}
      </div>
    </div>
  )
}

export function FormPreview() {
  return (
    <div className="flex h-full w-full flex-col gap-3 p-4">
      <div className="h-3 w-24 rounded bg-foreground/40" />
      <div className="space-y-2">
        <div>
          <div className="mb-1 h-2 w-10 rounded bg-muted-foreground/30" />
          <div className="h-7 w-full rounded-md border border-border bg-secondary/50" />
        </div>
        <div>
          <div className="mb-1 h-2 w-14 rounded bg-muted-foreground/30" />
          <div className="h-7 w-full rounded-md border border-border bg-secondary/50" />
        </div>
        <div>
          <div className="mb-1 h-2 w-10 rounded bg-muted-foreground/30" />
          <div className="h-14 w-full rounded-md border border-border bg-secondary/50" />
        </div>
      </div>
      <div className="h-8 w-full rounded-lg bg-accent/80 mt-auto flex items-center justify-center">
        <div className="h-2 w-12 rounded bg-accent-foreground/50" />
      </div>
    </div>
  )
}

export function AuthPreview() {
  return (
    <div className="flex h-full w-full items-center justify-center p-4">
      <div className="w-full max-w-[180px] space-y-3 rounded-xl border border-border bg-card p-4">
        <div className="flex justify-center">
          <div className="h-8 w-8 rounded-full bg-accent/30" />
        </div>
        <div className="h-2 mx-auto w-20 rounded bg-foreground/40" />
        <div className="space-y-2">
          <div className="h-6 rounded-md border border-border bg-secondary/50" />
          <div className="h-6 rounded-md border border-border bg-secondary/50" />
        </div>
        <div className="h-6 rounded-lg bg-accent/80" />
        <div className="flex items-center justify-center gap-2">
          <div className="h-[1px] flex-1 bg-border" />
          <span className="text-[8px] text-muted-foreground">or</span>
          <div className="h-[1px] flex-1 bg-border" />
        </div>
        <div className="flex gap-2 justify-center">
          <div className="h-6 w-6 rounded border border-border bg-secondary/50" />
          <div className="h-6 w-6 rounded border border-border bg-secondary/50" />
        </div>
      </div>
    </div>
  )
}

export function TablePreview() {
  return (
    <div className="flex h-full w-full flex-col gap-1 p-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="h-2 w-16 rounded bg-foreground/40" />
        <div className="ml-auto h-5 w-20 rounded-md border border-border bg-secondary/50" />
      </div>
      <div className="flex gap-2 border-b border-border pb-1">
        <div className="h-2 w-3 rounded bg-muted-foreground/20" />
        <div className="h-2 flex-1 rounded bg-muted-foreground/30" />
        <div className="h-2 w-12 rounded bg-muted-foreground/30" />
        <div className="h-2 w-10 rounded bg-muted-foreground/30" />
      </div>
      {[0.8, 0.6, 0.7, 0.5, 0.65].map((opacity, i) => (
        <div key={i} className="flex gap-2 border-b border-border/50 py-1.5">
          <div className="h-2 w-3 rounded bg-muted-foreground/10" />
          <div className="h-2 flex-1 rounded bg-muted-foreground/20" style={{ opacity }} />
          <div className="h-2 w-12 rounded bg-accent/30" />
          <div className="h-4 w-10 rounded-full bg-accent/20" />
        </div>
      ))}
    </div>
  )
}
