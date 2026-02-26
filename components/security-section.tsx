"use client"

import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  KeyRound,
  QrCode,
  Eye,
  FileWarning,
  UserX,
} from "lucide-react"

const vulnerabilities = [
  {
    type: "TOCTOU Attack",
    mechanism: "Side-stepping Signal guarantees via time-of-check issues",
    impact: "Total loss of message confidentiality",
    icon: ShieldAlert,
  },
  {
    type: "User Tracking",
    mechanism: "Exposure of Bluetooth MAC addresses/identifiers",
    impact: "Social graph production by state actors",
    icon: Eye,
  },
  {
    type: "Zip Bombs",
    mechanism: "Maliciously compressed packets (Decompression Bombs)",
    impact: "Network-wide denial of service (DoS)",
    icon: FileWarning,
  },
  {
    type: "Impersonation",
    mechanism: "Lack of authentication in broadcast channels",
    impact: "Spread of misinformation / fake rescue alerts",
    icon: UserX,
  },
]

const protections = [
  {
    title: "End-to-End Encryption",
    desc: "Double Ratchet Algorithm (Signal Protocol) for private 1:1 messages with forward secrecy and self-healing properties.",
    icon: KeyRound,
  },
  {
    title: "Noise Protocol Framework",
    desc: "Secure handshakes and transport encryption across BLE and Wi-Fi Direct links.",
    icon: Shield,
  },
  {
    title: "QR Code Handshakes",
    desc: "Local physical verification for contact exchange. Man-in-the-middle attacks become physically impossible.",
    icon: QrCode,
  },
  {
    title: "Anonymity by Default",
    desc: "No phone numbers or real-world identifiers. Users identified by transient cryptographic public keys that rotate periodically.",
    icon: ShieldCheck,
  },
]

export function SecuritySection() {
  return (
    <section id="security" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary font-mono">
            Privacy-First Architecture
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Hardening the Resilient Root
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Security is not a secondary feature — it is a prerequisite for
            trust. Root-Net learns from the catastrophic failures of Bridgefy
            and implements defense-in-depth.
          </p>
        </div>

        {/* Vulnerability landscape */}
        <div className="mb-16">
          <h3 className="mb-6 text-lg font-semibold text-foreground">
            Vulnerability Landscape: Lessons from Bridgefy
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {vulnerabilities.map((vuln) => (
              <div
                key={vuln.type}
                className="flex gap-4 rounded-xl border border-destructive/20 bg-destructive/5 p-5"
              >
                <vuln.icon className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{vuln.type}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{vuln.mechanism}</p>
                  <p className="mt-2 text-xs font-medium text-destructive">
                    Impact: {vuln.impact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Root-Net protections */}
        <div>
          <h3 className="mb-6 text-lg font-semibold text-foreground">
            Root-Net Cryptographic Hardening
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {protections.map((prot) => (
              <div
                key={prot.title}
                className="flex gap-4 rounded-xl border border-primary/20 bg-primary/5 p-5"
              >
                <prot.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{prot.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {prot.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
