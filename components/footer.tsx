import { Radio, Github } from "lucide-react"

const GITHUB_URL = "https://github.com/PraneethManthri/Root-Net"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
              <Radio className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm font-bold text-foreground">
              Root<span className="text-primary">-Net</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {["Architecture", "Technology", "Security", "Roadmap"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {link}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
              aria-label="View on GitHub"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-xs leading-relaxed text-muted-foreground max-w-2xl mx-auto">
            Resilient decentralized communication for humanitarian crisis
            response. Transforming every mobile device from a tool for
            consumption into a vital node in a global, off-grid safety net.
          </p>
        </div>
      </div>
    </footer>
  )
}
