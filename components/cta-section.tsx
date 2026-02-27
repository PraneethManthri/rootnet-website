"use client"

import { Radio, Github, FileText } from "lucide-react"

const GITHUB_URL = "https://github.com/PraneethManthri/Root-Net"

export function CtaSection() {
  return (
    <section id="contact" className="relative py-32 bg-black overflow-hidden">

      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(74,222,128,0.08),transparent_70%)]" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">

        <div className="relative overflow-hidden rounded-3xl border border-primary/40 bg-black/60 px-8 py-20 backdrop-blur-2xl transition-all duration-500 hover:shadow-[0_0_60px_rgba(74,222,128,0.25)]">

          {/* Animated left accent line */}
          <div className="absolute left-0 top-0 h-full w-1 bg-primary opacity-60" />

          {/* Icon */}
          <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 backdrop-blur-md shadow-inner">
            <Radio className="h-8 w-8 text-primary animate-pulse" />
          </div>

          {/* Heading */}
          <h2 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Join the Resilient Root
          </h2>

          <p className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground">
            When infrastructure fails, communities must not.
            Contribute to the evolution of decentralized,
            encrypted, off-grid communication.
          </p>

          {/* Buttons */}
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(74,222,128,0.4)] active:scale-95"
            >
              <Github className="h-5 w-5 transition-transform group-hover:scale-110" />
              Contribute on GitHub
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-border px-8 py-4 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_25px_rgba(74,222,128,0.3)] active:scale-95"
            >
              <FileText className="h-5 w-5 transition-transform group-hover:scale-110" />
              Read the Whitepaper
            </a>

          </div>

        </div>

      </div>
    </section>
  )
}