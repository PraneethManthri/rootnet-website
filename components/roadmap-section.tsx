"use client"

import { Code, Server, Map, Radio, FlaskConical, Globe } from "lucide-react"

const mvpFeatures = [
  { feature: "Networking", mvp: "Mocked NearbyService streams", production: "Full Wi-Fi Direct/BLE protocol stack" },
  { feature: "Routing", mvp: "Simulated hop logic via Timer", production: "PRoPHET/Epidemic C++ implementation" },
  { feature: "Discovery", mvp: "Auto-generating virtual peers", production: "Native WifiP2pManager discovery" },
  { feature: "Map", mvp: "Static image with mesh overlay", production: "Offline downloaded Map Tiles (SQLite)" },
]

const phases = [
  {
    phase: "Phase 1",
    title: "Front-End MVP",
    desc: "High-fidelity simulation with mesh visualization, virtual peer discovery, and scenario mode with real 2023 Turkey earthquake data.",
    icon: Code,
    status: "current",
  },
  {
    phase: "Phase 2",
    title: "Native Protocol Stack",
    desc: "Full Wi-Fi Direct and BLE integration on Android/iOS. PRoPHET routing engine in native C++. Real device-to-device mesh communication.",
    icon: Server,
    status: "next",
  },
  {
    phase: "Phase 3",
    title: "Offline Mapping",
    desc: "SQLite-backed offline map tiles. GPS coordinate sharing across mesh. Real-time SOS beacon visualization on the local mesh map.",
    icon: Map,
    status: "next",
  },
  {
    phase: "Phase 4",
    title: "Field Testing",
    desc: "Controlled disaster simulation exercises. Partnership with AFAD and AHBAP for real-world testing. Multi-hazard resilience validation.",
    icon: FlaskConical,
    status: "next",
  },
  {
    phase: "Phase 5",
    title: "Gateway Integration",
    desc: "Ruggedized radio gateways for long-range bridging. Satellite uplink for cross-regional data. Integration with government IXP infrastructure.",
    icon: Radio,
    status: "next",
  },
  {
    phase: "Phase 6",
    title: "Global Rollout",
    desc: "Open-source release. Multi-language support. SOS Hub protocol with battery-aware relay rotation for equitable mesh participation.",
    icon: Globe,
    status: "next",
  },
]

export function RoadmapSection() {
  return (
    <section id="roadmap" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary font-mono">
            Development Path
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            From Simulation to Field Protocol
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            A rapid transition from MVP demonstration to a battle-tested,
            delay-tolerant infrastructure.
          </p>
        </div>

        {/* MVP vs Production table */}
        <div className="mb-16 rounded-xl border border-border bg-card">
          <div className="border-b border-border px-6 py-4">
            <h3 className="text-lg font-semibold text-foreground">
              MVP vs. Production Implementation
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Feature
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-warning">
                    Presentation MVP
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-primary">
                    Production
                  </th>
                </tr>
              </thead>
              <tbody>
                {mvpFeatures.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={i < mvpFeatures.length - 1 ? "border-b border-border/50" : ""}
                  >
                    <td className="px-6 py-4 font-medium text-foreground">{row.feature}</td>
                    <td className="px-6 py-4 text-muted-foreground font-mono text-xs">
                      {row.mvp}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground font-mono text-xs">
                      {row.production}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Phase timeline */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase) => (
            <div
              key={phase.phase}
              className={`relative rounded-xl border p-6 transition-colors ${
                phase.status === "current"
                  ? "border-primary/40 bg-primary/5"
                  : "border-border bg-card hover:border-border"
              }`}
            >
              {phase.status === "current" && (
                <div className="absolute right-4 top-4">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                    </span>
                    IN PROGRESS
                  </span>
                </div>
              )}
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary border border-border">
                <phase.icon className={`h-5 w-5 ${phase.status === "current" ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground font-mono">
                {phase.phase}
              </p>
              <h3 className="mb-2 text-base font-bold text-foreground">{phase.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{phase.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
