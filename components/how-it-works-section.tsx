"use client"

import { Smartphone, Waves, Share2, Satellite, ArrowRight } from "lucide-react"

const steps = [
  {
    icon: Smartphone,
    step: "01",
    title: "Device Discovery",
    desc: "Every smartphone becomes a mesh node. BLE continuously scans for nearby peers and exchanges routing metadata.",
    detail:
      "Bluetooth Low Energy acts as the persistent heartbeat layer, maintaining topology awareness with minimal power consumption.",
  },
  {
    icon: Waves,
    step: "02",
    title: "Store-Carry-Forward",
    desc: "Messages are stored locally and forwarded hop-by-hop.",
    detail:
      "Delay-Tolerant Networking (DTN) assumes intermittent connectivity. Packets survive across relay devices without requiring a live end-to-end path.",
  },
  {
    icon: Share2,
    step: "03",
    title: "Predictive Routing",
    desc: "PRoPHET routing selects optimal relay paths using encounter history.",
    detail:
      "Delivery predictability increases with node encounters and decays over time, enabling intelligent probabilistic routing across the mesh.",
  },
  {
    icon: Satellite,
    step: "04",
    title: "Bridge to Grid",
    desc: "When connectivity is restored, messages burst outward.",
    detail:
      "A node reaching cellular or satellite connectivity flushes queued packets to the wider internet, closing the rescue loop.",
  },
]

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative py-28 bg-black overflow-hidden"
    >
      {/* Subtle grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="mb-20 text-center">
          <p className="mb-3 text-xs uppercase tracking-widest text-primary font-mono">
            Protocol Flow
          </p>
          <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
            How Root-Net Operates
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A packet-level architecture transforming passive smartphones
            into resilient communication relays.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid gap-10 lg:grid-cols-2">

          {steps.map((step, i) => (
            <div
              key={step.step}
              className="group relative overflow-hidden rounded-2xl border border-border bg-black/60 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-primary hover:shadow-[0_0_45px_rgba(74,222,128,0.2)]"
            >
              {/* Left accent activation bar */}
              <div className="absolute left-0 top-0 h-full w-1 bg-primary opacity-0 transition-all duration-500 group-hover:opacity-100" />

              <div className="mb-6 flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 backdrop-blur-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>

                <span className="text-sm font-mono font-bold text-primary/40">
                  {step.step}
                </span>
              </div>

              <h3 className="mb-3 text-xl font-bold text-foreground">
                {step.title}
              </h3>

              <p className="mb-5 text-sm text-muted-foreground leading-relaxed">
                {step.desc}
              </p>

              {/* Terminal detail block */}
              <div className="rounded-xl border border-border bg-black/40 px-5 py-4 font-mono text-xs tracking-wide text-muted-foreground transition-all duration-300 group-hover:bg-primary/5">
                {step.detail}
              </div>

              {/* Arrow indicator for desktop flow */}
              {i < steps.length - 1 && (
                <div className="absolute -bottom-4 left-1/2 hidden -translate-x-1/2 lg:block">
                  <ArrowRight className="h-4 w-4 rotate-90 text-primary/30" />
                </div>
              )}
            </div>
          ))}

        </div>

        {/* Flow visualization */}
        <div className="mt-20 flex items-center justify-center gap-4">
          {steps.map((step, i) => (
            <div key={step.step} className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-primary/10 backdrop-blur-md">
                <step.icon className="h-5 w-5 text-primary" />
              </div>
              {i < steps.length - 1 && (
                <div className="hidden h-px w-16 bg-primary/30 sm:block" />
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}