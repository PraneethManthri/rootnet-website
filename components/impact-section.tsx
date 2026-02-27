"use client"

import { Radio as RadioIcon, Users, Building2 } from "lucide-react"

const layers = [
  {
    icon: RadioIcon,
    role: "Responders",
    desc: "Long-range radio gateways bridging mesh to command infrastructure."
  },
  {
    icon: Users,
    role: "Civilians",
    desc: "Neighborhood-level SOS broadcasting and coordination."
  },
  {
    icon: Building2,
    role: "Infrastructure",
    desc: "Surviving IXPs act as high-bandwidth relays."
  },
]

export function ImpactSection() {
  return (
    <section className="relative py-28 bg-black">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight">
            Scaling the Mesh for Real Impact
          </h2>
          <p className="mt-4 text-muted-foreground">
            A unified communication layer across responders, civilians, and infrastructure.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {layers.map((layer) => (
            <div
              key={layer.role}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-primary hover:shadow-[0_0_45px_rgba(74,222,128,0.2)]"
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-primary opacity-0 transition-all duration-500 group-hover:opacity-100" />

              <layer.icon className="mb-4 h-8 w-8 text-primary transition-transform group-hover:scale-110" />
              <h3 className="mb-2 text-xl font-bold">{layer.role}</h3>
              <p className="text-sm text-muted-foreground">{layer.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-primary/40 bg-primary/10 p-10 backdrop-blur-xl transition-all hover:shadow-[0_0_50px_rgba(74,222,128,0.25)]">
          <h3 className="mb-3 text-xl font-bold">
            SOS Hub Protocol: Fair Relay Rotation
          </h3>
          <p className="text-muted-foreground">
            Battery-aware relay logic ensures even 5% devices remain connected
            for the 72-hour golden survival window.
          </p>
          <div className="mt-6 inline-block rounded-xl border border-primary bg-black/50 px-8 py-4 font-mono text-4xl text-primary shadow-inner">
            72h
          </div>
        </div>
      </div>
    </section>
  )
}