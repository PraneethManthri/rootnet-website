"use client"

import { Radio as RadioIcon, Users, Building2 } from "lucide-react"

const layers = [
  {
    icon: RadioIcon,
    role: "Responders",
    desc: "Use ruggedized radios (e.g., Hytera DMR) as long-range gateways bridging the mesh to formal command structures.",
    color: "text-primary",
    bg: "bg-primary/10 border-primary/20",
  },
  {
    icon: Users,
    role: "Civilians",
    desc: "Use Root-Net on standard smartphones for local neighborhood coordination, SOS broadcasting, and resource sharing.",
    color: "text-chart-2",
    bg: "bg-chart-2/10 border-chart-2/20",
  },
  {
    icon: Building2,
    role: "Infrastructure",
    desc: "Surviving terrestrial nodes (IXPs) act as high-bandwidth bridges for cross-regional data relay and aid coordination.",
    color: "text-warning",
    bg: "bg-warning/10 border-warning/20",
  },
]

export function ImpactSection() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary font-mono">
            Unified Communication Layer
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Scaling the Mesh for Real Impact
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Like a game of digital telephone, the mesh network grows
            exponentially stronger with each additional user. From 1990 to
            2018, natural disasters affected over 5.89 billion people, costing
            US $2.95 trillion.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {layers.map((layer) => (
            <div
              key={layer.role}
              className="rounded-xl border border-border bg-card p-6 lg:p-8"
            >
              <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-lg border ${layer.bg}`}>
                <layer.icon className={`h-6 w-6 ${layer.color}`} />
              </div>
              <h3 className="mb-2 text-lg font-bold text-foreground">{layer.role}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{layer.desc}</p>
            </div>
          ))}
        </div>

        {/* SOS Hub Protocol callout */}
        <div className="mt-12 rounded-xl border border-primary/20 bg-primary/5 p-6 lg:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="mb-2 text-lg font-bold text-foreground">
                SOS Hub Protocol: Fair Relay Rotation
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Root-Net rotates the burden of acting as a network relay based on
                battery charge. Even devices with 5% battery can remain connected
                to the life-saving mesh for the full 72-hour golden period. No
                device is left behind.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-center rounded-lg border border-primary/20 bg-background px-6 py-4">
              <span className="text-3xl font-bold text-primary font-mono">72h</span>
              <span className="text-xs text-muted-foreground">Golden Period Coverage</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
