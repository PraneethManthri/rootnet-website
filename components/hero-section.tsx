"use client"

import { MeshCanvas } from "./mesh-canvas"
import { ArrowDown, Shield, Wifi, Radio, Github } from "lucide-react"

const GITHUB_URL = "https://github.com/PraneethManthri/Root-Net"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20 bg-black">
      <MeshCanvas />

      {/* Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Gradient Fade */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(74,222,128,0.08),transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="text-xs font-medium tracking-wide text-primary">
            DECENTRALIZED MESH PROTOCOL
          </span>
        </div>

        <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          When Towers Fall,{" "}
          <span className="bg-gradient-to-r from-primary via-green-400 to-emerald-500 bg-clip-text text-transparent">
            People Stay Connected
          </span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
          Root-Net transforms every smartphone into a resilient communication node.
          BLE + Wi-Fi Direct form an adaptive, encrypted, delay-tolerant mesh
          when infrastructure collapses.
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#how-it-works"
            className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:shadow-[0_0_30px_rgba(74,222,128,0.4)]"
          >
            Explore Architecture
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border px-6 py-3 transition-all hover:border-primary hover:shadow-[0_0_25px_rgba(74,222,128,0.3)]"
          >
            View on GitHub
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[{
            icon: Wifi,
            label: "Zero Infrastructure",
            desc: "No towers required"
          },{
            icon: Shield,
            label: "End-to-End Encrypted",
            desc: "Signal + Noise Protocol"
          },{
            icon: Radio,
            label: "Store-Carry-Forward",
            desc: "Delay-Tolerant Networking"
          }].map((item) => (
            <div
              key={item.label}
              className="group rounded-xl border border-border bg-card/50 p-6 backdrop-blur-lg transition-all duration-500 hover:-translate-y-2 hover:border-primary hover:shadow-[0_0_35px_rgba(74,222,128,0.25)]"
            >
              <item.icon className="mx-auto mb-3 h-6 w-6 text-primary transition-transform group-hover:scale-110" />
              <p className="font-semibold">{item.label}</p>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <ArrowDown className="mx-auto animate-bounce text-muted-foreground" />
        </div>
      </div>
    </section>
  )
}