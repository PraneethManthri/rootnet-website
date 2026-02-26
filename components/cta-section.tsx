"use client"

import { Radio, Github, FileText } from "lucide-react"

export function CtaSection() {
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="rounded-2xl border border-primary/20 bg-primary/5 px-6 py-16 lg:px-12">
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
            <Radio className="h-7 w-7 text-primary" />
          </div>

          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Join the Resilient Root
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
            When the towers fall, the people remain connected, organized, and
            visible to those who can save them. Help us build the future of
            off-grid crisis communication.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://github.com/PraneethManthri/Root-Net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Github className="h-4 w-4" />
              View on GitHub
            </a>
            <a
              href="https://github.com/PraneethManthri/Root-Net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted"
            >
              <FileText className="h-4 w-4" />
              Read the Whitepaper
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
