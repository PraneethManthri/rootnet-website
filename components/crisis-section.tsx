"use client"

import { useEffect, useRef, useState } from "react"
import { AlertTriangle, Clock, Users, Skull } from "lucide-react"

function useCountUp(end: number, duration: number = 2000, suffix: string = "") {
  const [value, setValue] = useState("0")
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const startTime = performance.now()
          const animate = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            const current = Math.floor(eased * end)
            setValue(current.toLocaleString() + suffix)
            if (progress < 1) requestAnimationFrame(animate)
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration, suffix])

  return { ref, value }
}

const survivalData = [
  { time: "First 24 Hours", rate: "90%", reality: "Local self-organized rescue is primary.", urgency: "high" },
  { time: "24 - 48 Hours", rate: "50-60%", reality: "Aid distribution and triage begin.", urgency: "medium" },
  { time: "48 - 72 Hours", rate: "20-30%", reality: "Critical window without water/food.", urgency: "low" },
  { time: "After 72 Hours", rate: "<10%", reality: "Recovery replaces rescue as priority.", urgency: "critical" },
]

export function CrisisSection() {
  const stat1 = useCountUp(53537, 2500)
  const stat2 = useCountUp(14, 2000, "M")
  const stat3 = useCountUp(72, 1500)
  const stat4 = useCountUp(3, 1000)

  return (
    <section id="crisis" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mb-16 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary font-mono">
            The Problem
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Infrastructure Fragility in Extreme Environments
          </h2>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            When the 7.8 magnitude earthquake struck Turkiye in February 2023,
            billions of dollars of telecommunications infrastructure became
            useless at the exact moment it was most required.
          </p>
        </div>

        {/* Stats grid */}
        <div className="mb-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { ref: stat1.ref, value: stat1.value, label: "Deaths Confirmed", sublabel: "Turkiye, 2023 earthquakes", icon: Skull, color: "text-destructive" },
            { ref: stat2.ref, value: stat2.value, label: "People Affected", sublabel: "Across 11 provinces", icon: Users, color: "text-primary" },
            { ref: stat3.ref, value: stat3.value, label: "Hour Golden Window", sublabel: "Maximum survival period", icon: Clock, color: "text-warning" },
            { ref: stat4.ref, value: stat4.value, label: "Days of Digital Darkness", sublabel: "Hatay Province comms severed", icon: AlertTriangle, color: "text-destructive" },
          ].map((stat) => (
            <div
              key={stat.label}
              ref={stat.ref}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/30"
            >
              <stat.icon className={`mb-4 h-5 w-5 ${stat.color}`} />
              <p className={`text-3xl font-bold tracking-tight ${stat.color} sm:text-4xl`}>
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">{stat.label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{stat.sublabel}</p>
            </div>
          ))}
        </div>

        {/* Survival rate table */}
        <div className="rounded-xl border border-border bg-card">
          <div className="border-b border-border px-6 py-4">
            <h3 className="text-lg font-semibold text-foreground">
              Survival Rate vs. Time Post-Disaster
            </h3>
            <p className="text-sm text-muted-foreground">
              Communication availability is a primary determinant of survival probability
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Time Window
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Survival Rate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Operational Reality
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Urgency
                  </th>
                </tr>
              </thead>
              <tbody>
                {survivalData.map((row, i) => (
                  <tr
                    key={row.time}
                    className={i < survivalData.length - 1 ? "border-b border-border/50" : ""}
                  >
                    <td className="px-6 py-4 font-medium text-foreground font-mono text-xs">
                      {row.time}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          row.urgency === "high"
                            ? "bg-primary/10 text-primary"
                            : row.urgency === "medium"
                            ? "bg-warning/10 text-warning"
                            : row.urgency === "low"
                            ? "bg-destructive/20 text-destructive"
                            : "bg-destructive/30 text-destructive"
                        }`}
                      >
                        {row.rate}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{row.reality}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div
                          className={`h-2 w-2 rounded-full ${
                            row.urgency === "high"
                              ? "bg-primary"
                              : row.urgency === "medium"
                              ? "bg-warning"
                              : "bg-destructive"
                          }`}
                        />
                        <span className="text-xs capitalize text-muted-foreground">
                          {row.urgency === "critical" ? "No rescue" : row.urgency}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
