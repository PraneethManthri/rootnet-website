"use client"

import { Bluetooth, Wifi, Zap, Gauge, Lock, Signal } from "lucide-react"

const comparisonData = [
  { feature: "Max Range", ble: "~100m (330 ft)", wifi: "Up to 200m" },
  { feature: "Bandwidth", ble: "~1-2 Mbps", wifi: "Up to 250 Mbps" },
  { feature: "Power Impact", ble: "Minimal", wifi: "Significant" },
  { feature: "Security", ble: "AES-128", wifi: "WPA2/WPA3" },
  { feature: "Primary Use", ble: "Peer discovery & packet sync", wifi: "Media / voice / map transfer" },
]

export function TechnologySection() {
  return (
    <section id="technology" className="relative py-28 bg-black overflow-hidden">

      {/* Subtle grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="mb-20 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary font-mono">
            Dual Transport Engine
          </p>
          <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Hybrid Mesh Transport Layer
          </h2>
          <p className="text-lg text-muted-foreground">
            BLE maintains constant low-power peer discovery.
            Wi-Fi Direct activates for high-bandwidth burst transfers.
            Together, they form an adaptive communication engine.
          </p>
        </div>

        {/* Protocol Cards */}
        <div className="mb-20 grid gap-10 lg:grid-cols-2">

          {/* BLE Card */}
          <div className="group relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-black/60 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_45px_rgba(34,211,238,0.25)]">

            <div className="absolute left-0 top-0 h-full w-1 bg-cyan-400 opacity-0 transition-all duration-500 group-hover:opacity-100" />

            <div className="mb-6 flex items-center gap-3">
              <Bluetooth className="h-7 w-7 text-cyan-400" />
              <div>
                <h3 className="text-xl font-bold text-cyan-400">
                  Bluetooth Low Energy
                </h3>
                <p className="text-xs text-muted-foreground">
                  Always-On Discovery Layer
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { icon: Signal, text: "Continuous peer scanning (~100m radius)" },
                { icon: Zap, text: "Ultra-low battery consumption" },
                { icon: Lock, text: "AES-128 transport encryption" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-start gap-3 rounded-lg bg-cyan-400/5 px-4 py-3 transition-all group-hover:bg-cyan-400/10"
                >
                  <item.icon className="mt-0.5 h-4 w-4 text-cyan-400" />
                  <p className="text-sm text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* WiFi Card */}
          <div className="group relative overflow-hidden rounded-2xl border border-primary/40 bg-black/60 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_45px_rgba(74,222,128,0.3)]">

            <div className="absolute left-0 top-0 h-full w-1 bg-primary opacity-0 transition-all duration-500 group-hover:opacity-100" />

            <div className="mb-6 flex items-center gap-3">
              <Wifi className="h-7 w-7 text-primary" />
              <div>
                <h3 className="text-xl font-bold text-primary">
                  Wi-Fi Direct (P2P)
                </h3>
                <p className="text-xs text-muted-foreground">
                  High-Bandwidth Burst Layer
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { icon: Gauge, text: "Up to 250 Mbps transfer speed" },
                { icon: Zap, text: "Activated only when required" },
                { icon: Lock, text: "WPA2 / WPA3 secured sessions" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-start gap-3 rounded-lg bg-primary/5 px-4 py-3 transition-all group-hover:bg-primary/10"
                >
                  <item.icon className="mt-0.5 h-4 w-4 text-primary" />
                  <p className="text-sm text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="relative overflow-hidden rounded-2xl border border-border bg-black/60 backdrop-blur-xl">

          <div className="border-b border-border px-8 py-6">
            <h3 className="text-xl font-bold">
              Transport Layer Comparison
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm font-mono tracking-wide">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-8 py-4 text-left text-xs uppercase text-muted-foreground">
                    Feature
                  </th>
                  <th className="px-8 py-4 text-left text-xs uppercase text-cyan-400">
                    BLE
                  </th>
                  <th className="px-8 py-4 text-left text-xs uppercase text-primary">
                    Wi-Fi Direct
                  </th>
                </tr>
              </thead>

              <tbody>
                {comparisonData.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`transition-all duration-300 hover:bg-primary/5 ${
                      i < comparisonData.length - 1
                        ? "border-b border-border/40"
                        : ""
                    }`}
                  >
                    <td className="px-8 py-5 font-semibold text-foreground">
                      {row.feature}
                    </td>
                    <td className="px-8 py-5 text-cyan-300">
                      {row.ble}
                    </td>
                    <td className="px-8 py-5 text-primary">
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