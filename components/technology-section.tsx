"use client"

import { Bluetooth, Wifi, Zap, Gauge, Lock, Signal } from "lucide-react"

const comparisonData = [
  { feature: "Max Range", ble: "~100m (330 ft)", wifi: "Up to 200m" },
  { feature: "Bandwidth", ble: "~1-2 Mbps", wifi: "Up to 250 Mbps" },
  { feature: "Power Impact", ble: "Minimal", wifi: "Significant" },
  { feature: "Security", ble: "AES-128", wifi: "WPA2/WPA3" },
  { feature: "Primary Use", ble: "Peer discovery & tiny packet sync", wifi: "Large file/media/voice transfer" },
]

export function TechnologySection() {
  return (
    <section id="technology" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary font-mono">
            Dual Transport Layer
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            BLE + Wi-Fi Direct: The Hybrid Engine
          </h2>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Root-Net orchestrates two hardware transports seamlessly. Bluetooth
            acts as the persistent heartbeat while Wi-Fi Direct handles
            high-bandwidth bursts.
          </p>
        </div>

        {/* Two protocol cards */}
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6 lg:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-2/10 border border-chart-2/20">
                <Bluetooth className="h-5 w-5 text-chart-2" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">Bluetooth Low Energy</h3>
                <p className="text-xs text-muted-foreground">Always-On Discovery Layer</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { icon: Signal, text: "Constantly scans for nearby peers within ~100m radius" },
                { icon: Zap, text: "Minimal battery drain for sustained background operation" },
                { icon: Lock, text: "AES-128 standard encryption on all transmissions" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3 rounded-lg bg-secondary/50 px-4 py-3">
                  <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-chart-2" />
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 lg:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                <Wifi className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">Wi-Fi Direct (P2P)</h3>
                <p className="text-xs text-muted-foreground">High-Bandwidth Burst Layer</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { icon: Gauge, text: "Up to 250 Mbps for photos, voice notes, and maps" },
                { icon: Zap, text: "Activated on-demand, returns to low-power state after transfer" },
                { icon: Lock, text: "WPA2/WPA3 standard security with Group Owner negotiation" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3 rounded-lg bg-secondary/50 px-4 py-3">
                  <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Comparison table */}
        <div className="rounded-xl border border-border bg-card">
          <div className="border-b border-border px-6 py-4">
            <h3 className="text-lg font-semibold text-foreground">
              Transport Layer Comparison
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Feature
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-chart-2">
                    <span className="flex items-center gap-1.5">
                      <Bluetooth className="h-3 w-3" /> BLE
                    </span>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-primary">
                    <span className="flex items-center gap-1.5">
                      <Wifi className="h-3 w-3" /> Wi-Fi Direct
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={i < comparisonData.length - 1 ? "border-b border-border/50" : ""}
                  >
                    <td className="px-6 py-4 font-medium text-foreground">{row.feature}</td>
                    <td className="px-6 py-4 text-muted-foreground font-mono text-xs">
                      {row.ble}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground font-mono text-xs">
                      {row.wifi}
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
