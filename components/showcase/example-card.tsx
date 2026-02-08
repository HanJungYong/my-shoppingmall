"use client"

import React from "react"

import { useState } from "react"
import type { LucideIcon } from "lucide-react"
import { ArrowUpRight } from "lucide-react"

interface ExampleCardProps {
  title: string
  description: string
  prompt: string
  icon: LucideIcon
  preview: React.ReactNode
  tags: string[]
}

export function ExampleCard({ title, description, prompt, icon: Icon, preview, tags }: ExampleCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-52 overflow-hidden bg-secondary/30">
        <div
          className="flex h-full items-center justify-center transition-transform duration-500"
          style={{ transform: isHovered ? "scale(1.03)" : "scale(1)" }}
        >
          {preview}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
      </div>

      <div className="p-5">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <Icon className="h-4 w-4" />
          </div>
          <h3 className="font-semibold text-foreground">{title}</h3>
          <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
        </div>

        <p className="mb-3 text-sm text-muted-foreground leading-relaxed">{description}</p>

        <div className="mb-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-secondary px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="rounded-lg bg-secondary/50 p-3">
          <p className="font-mono text-xs text-muted-foreground">
            <span className="text-accent">{'"'}</span>
            {prompt}
            <span className="text-accent">{'"'}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
