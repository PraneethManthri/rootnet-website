"use client"

import { MeshCanvas } from "./mesh-canvas"
import { ArrowDown, Shield, Wifi, Radio, Github } from "lucide-react"

const GITHUB_URL = "https://github.com/PraneethManthri/Root-Net"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
      <MeshCanvas />

      {/* Overlay gradient */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_70%)]" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-[linear-gradient(to_top,var(--background),transparent)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="text-xs font-medium tracking-wide text-primary">
            DECENTRALIZED MESH PROTOCOL
          </span>
        </div>

        <h1 className="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          When Towers Fall,{" "}
          <span className="text-primary">People Stay Connected</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Root-Net transforms every smartphone into a resilient communication
          node. Using BLE and Wi-Fi Direct, it creates an ad-hoc mesh network
          that enables SOS messaging, GPS coordination, and voice relay when
          every cell tower in a 50-mile radius is offline.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Radio className="h-4 w-4" />
            Explore the Architecture
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted"
          >
            <Github className="h-4 w-4" />
            View on GitHub
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              icon: Wifi,
              label: "Zero Infrastructure",
              desc: "No towers, no internet needed",
            },
            {
              icon: Shield,
              label: "End-to-End Encrypted",
              desc: "Signal Protocol + Noise Framework",
            },
            {
              icon: Radio,
              label: "Store-Carry-Forward",
              desc: "Delay-Tolerant Networking",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-2 rounded-xl border border-border/50 bg-card/50 px-4 py-5 backdrop-blur-sm"
            >
              <item.icon className="h-5 w-5 text-primary" />
              <p className="text-sm font-semibold text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <a
            href="#crisis"
            className="inline-flex animate-bounce items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Scroll to crisis data"
          >
            <ArrowDown className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
