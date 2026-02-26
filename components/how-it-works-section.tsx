"use client"

import { Smartphone, Waves, Share2, Satellite, ArrowRight } from "lucide-react"

const steps = [
  {
    icon: Smartphone,
    step: "01",
    title: "Device Discovery",
    desc: "Every smartphone becomes a node. BLE constantly scans for nearby peers, building a dynamic mesh topology in real time.",
    detail: "Bluetooth Low Energy acts as the persistent heartbeat, exchanging routing tables and small text packets with minimal power consumption.",
  },
  {
    icon: Waves,
    step: "02",
    title: "Store-Carry-Forward",
    desc: "Messages are stored locally and forwarded hop-by-hop. No continuous end-to-end path required.",
    detail: "Using Delay-Tolerant Networking (DTN), Root-Net assumes connectivity may never exist simultaneously. Packets survive the journey through multiple relay nodes.",
  },
  {
    icon: Share2,
    step: "03",
    title: "Intelligent Routing",
    desc: "PRoPHET algorithm predicts optimal routes using encounter history and transitivity metrics.",
    detail: "Delivery predictability P(a,b) increases with encounters and decays over time, enabling efficient multi-hop message delivery across the mesh.",
  },
  {
    icon: Satellite,
    step: "04",
    title: "Bridge to Grid",
    desc: "When a node reaches cellular or satellite connectivity, queued messages burst through to the outside world.",
    detail: "The communication loop closes: from a trapped victim's phone to a volunteer, and eventually to a device with a surviving satellite or cellular link.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary font-mono">
            Architecture
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            How Root-Net Works
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            A packet-level resilient architecture that transforms passive
            endpoints into active communication relays.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {steps.map((step, i) => (
            <div
              key={step.step}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 lg:p-8"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                  <step.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="text-sm font-bold text-primary/40 font-mono">
                  {step.step}
                </span>
              </div>

              <h3 className="mb-2 text-xl font-bold text-foreground">{step.title}</h3>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {step.desc}
              </p>

              <div className="rounded-lg bg-secondary/50 border border-border/50 px-4 py-3">
                <p className="text-xs leading-relaxed text-muted-foreground font-mono">
                  {step.detail}
                </p>
              </div>

              {i < steps.length - 1 && (
                <div className="absolute -bottom-3 left-1/2 hidden -translate-x-1/2 lg:block">
                  <ArrowRight className="h-4 w-4 rotate-90 text-primary/30" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Visual flow indicator */}
        <div className="mt-12 flex items-center justify-center gap-3">
          {steps.map((step, i) => (
            <div key={step.step} className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                <step.icon className="h-4 w-4 text-primary" />
              </div>
              {i < steps.length - 1 && (
                <div className="hidden h-px w-12 bg-primary/20 sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
