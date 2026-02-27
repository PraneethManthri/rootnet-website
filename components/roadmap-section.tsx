"use client"

import { Code, Server, Map, Radio, FlaskConical, Globe } from "lucide-react"

const mvpFeatures = [
  { feature: "Networking", mvp: "Mocked NearbyService streams", production: "Full Wi-Fi Direct/BLE protocol stack" },
  { feature: "Routing", mvp: "Simulated hop logic via Timer", production: "PRoPHET / Epidemic C++ engine" },
  { feature: "Discovery", mvp: "Auto-generated virtual peers", production: "Native WifiP2pManager discovery" },
  { feature: "Map", mvp: "Static mesh overlay image", production: "Offline Map Tiles (SQLite)" },
]

const phases = [
  {
    phase: "Phase 1",
    title: "Front-End MVP",
    desc: "High-fidelity simulation with mesh visualization and disaster scenario modeling.",
    icon: Code,
    status: "current",
  },
  {
    phase: "Phase 2",
    title: "Native Protocol Stack",
    desc: "Wi-Fi Direct + BLE routing with real device mesh communication.",
    icon: Server,
    status: "next",
  },
  {
    phase: "Phase 3",
    title: "Offline Mapping",
    desc: "SQLite offline tiles with live GPS relay over mesh.",
    icon: Map,
    status: "next",
  },
  {
    phase: "Phase 4",
    title: "Field Testing",
    desc: "Controlled disaster simulations with resilience validation.",
    icon: FlaskConical,
    status: "next",
  },
  {
    phase: "Phase 5",
    title: "Gateway Integration",
    desc: "Satellite and long-range radio bridging.",
    icon: Radio,
    status: "next",
  },
  {
    phase: "Phase 6",
    title: "Global Rollout",
    desc: "Open-source release with battery-aware relay logic.",
    icon: Globe,
    status: "next",
  },
]

export function RoadmapSection() {
  return (
    <section id="roadmap" className="relative py-28 overflow-hidden">

      {/* Soft background glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mb-20 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary font-mono">
            Development Path
          </p>

          <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            From Simulation to Field Protocol
          </h2>

          <p className="mx-auto max-w-2xl text-muted-foreground sm:text-lg">
            A structured transition from prototype simulation to resilient real-world infrastructure.
          </p>
        </div>

        {/* Modern Glass Table */}
        <div className="mb-24 rounded-3xl border border-border/50 bg-card/60 backdrop-blur-xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-primary/10">

          <div className="border-b border-border/60 bg-secondary/30 px-8 py-6">
            <h3 className="text-xl font-semibold text-foreground">
              MVP vs Production Implementation
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="px-8 py-5 text-left text-xs uppercase tracking-widest text-muted-foreground">
                    Feature
                  </th>
                  <th className="px-8 py-5 text-left text-xs uppercase tracking-widest text-orange-400">
                    Presentation MVP
                  </th>
                  <th className="px-8 py-5 text-left text-xs uppercase tracking-widest text-primary">
                    Production
                  </th>
                </tr>
              </thead>

              <tbody>
                {mvpFeatures.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`group transition-all duration-300 hover:bg-primary/5 ${
                      i < mvpFeatures.length - 1 ? "border-b border-border/40" : ""
                    }`}
                  >
                    <td className="px-8 py-6 font-semibold text-foreground transition-all duration-300 group-hover:translate-x-1">
                      {row.feature}
                    </td>

                    <td className="px-8 py-6 font-mono text-xs text-orange-400/80 transition-all duration-300 group-hover:translate-x-2">
                      {row.mvp}
                    </td>

                    <td className="px-8 py-6 font-mono text-xs text-primary/80 transition-all duration-300 group-hover:translate-x-2">
                      {row.production}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Phase Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase) => (
            <div
              key={phase.phase}
              className={`group relative rounded-2xl border p-8 transition-all duration-500 cursor-pointer
              hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/20 active:scale-95 ${
                phase.status === "current"
                  ? "border-primary/50 bg-primary/5"
                  : "border-border bg-card hover:border-primary/40"
              }`}
            >

              {/* Accent glow bar */}
              <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-primary opacity-0 transition-all duration-500 group-hover:opacity-100" />

              {/* Current badge */}
              {phase.status === "current" && (
                <div className="absolute right-6 top-6">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-semibold text-primary">
                    IN PROGRESS
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary border border-border transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                <phase.icon
                  className={`h-6 w-6 ${
                    phase.status === "current"
                      ? "text-primary"
                      : "text-muted-foreground group-hover:text-primary"
                  }`}
                />
              </div>

              <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground font-mono">
                {phase.phase}
              </p>

              <h3 className="mb-3 text-lg font-bold text-foreground transition-colors duration-300 group-hover:text-primary">
                {phase.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {phase.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}