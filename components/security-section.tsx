"use client"

import { ShieldCheck, AlertTriangle, Lock, QrCode } from "lucide-react"

const vulnerabilities = [
  {
    title: "Message Interception",
    desc: "Unencrypted broadcasts expose sensitive coordination data to hostile listeners.",
  },
  {
    title: "Impersonation",
    desc: "Lack of authentication enables malicious fake rescue alerts.",
  },
  {
    title: "Traffic Analysis",
    desc: "State actors can reconstruct social graphs from metadata.",
  },
  {
    title: "Denial of Service",
    desc: "Malicious packet flooding can disrupt mesh communication.",
  },
]

const protections = [
  {
    title: "End-to-End Encryption",
    desc: "Signal-based Double Ratchet ensures forward secrecy.",
    icon: Lock,
  },
  {
    title: "Noise Protocol Framework",
    desc: "Secure transport encryption across BLE & Wi-Fi Direct.",
    icon: ShieldCheck,
  },
  {
    title: "QR Code Handshakes",
    desc: "Physical verification eliminates MITM attacks.",
    icon: QrCode,
  },
  {
    title: "Anonymity by Default",
    desc: "No phone numbers. Rotating public keys protect identity.",
    icon: ShieldCheck,
  },
]

export function SecuritySection() {
  return (
    <section id="security" className="relative py-28 overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-red-500/5 via-transparent to-primary/5" />

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mb-20 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary font-mono">
            Cryptographic Hardening
          </p>

          <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Attack Surface vs Defense Layer
          </h2>

          <p className="mx-auto max-w-2xl text-muted-foreground sm:text-lg">
            Every threat vector is countered with layered, modern cryptographic safeguards.
          </p>
        </div>

        {/* Threats */}
        <div className="mb-20">
          <h3 className="mb-8 text-lg font-semibold text-destructive">
            Threat Landscape
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {vulnerabilities.map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-destructive/30 bg-destructive/5 p-8 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-red-500/30 cursor-pointer"
              >

                {/* Red glow strip */}
                <div className="absolute left-0 top-0 h-full w-1 bg-destructive opacity-0 transition-all duration-500 group-hover:opacity-100" />

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10 border border-destructive/30 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <AlertTriangle className="h-6 w-6 text-destructive" />
                </div>

                <h4 className="mb-3 font-semibold text-foreground group-hover:text-destructive transition-colors duration-300">
                  {item.title}
                </h4>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Protections */}
        <div>
          <h3 className="mb-8 text-lg font-semibold text-primary">
            Defensive Architecture
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {protections.map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-primary/30 bg-primary/5 p-8 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/30 cursor-pointer"
              >

                {/* Green glow strip */}
                <div className="absolute left-0 top-0 h-full w-1 bg-primary opacity-0 transition-all duration-500 group-hover:opacity-100" />

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary border border-border transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>

                <h4 className="mb-3 font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h4>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}