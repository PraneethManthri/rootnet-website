"use client"

import { useEffect, useState, useCallback } from "react"
import { Users, GitFork, Star, ExternalLink } from "lucide-react"

const GITHUB_REPO = "PraneethManthri/Root-Net"
const GITHUB_URL = `https://github.com/${GITHUB_REPO}`

interface Contributor {
  id: number
  login: string
  avatar_url: string
  html_url: string
  contributions: number
}

interface RepoStats {
  stars: number
  forks: number
}

export function ContributorsSection() {
  const [contributors, setContributors] = useState<Contributor[]>([])
  const [repoStats, setRepoStats] = useState<RepoStats>({ stars: 0, forks: 0 })
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const [contribRes, repoRes] = await Promise.all([
        fetch(`https://api.github.com/repos/${GITHUB_REPO}/contributors?per_page=50`),
        fetch(`https://api.github.com/repos/${GITHUB_REPO}`),
      ])

      if (contribRes.ok) {
        const contribData = await contribRes.json()
        setContributors(contribData)
      }

      if (repoRes.ok) {
        const repoData = await repoRes.json()
        setRepoStats({
          stars: repoData.stargazers_count ?? 0,
          forks: repoData.forks_count ?? 0,
        })
      }
    } catch {
      // Fail silently — display fallback UI
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return (
    <section id="contributors" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Open Source
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Built by the Community
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
            Root-Net is open source. Every contributor strengthens the mesh,
            bringing resilient communication closer to those who need it most.
          </p>
        </div>

        {/* Live Stats Bar */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 px-5 py-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {loading ? "..." : contributors.length}
              </span>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Contributors</p>
              <p className="text-lg font-bold tabular-nums text-foreground">
                {loading ? "--" : contributors.length}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
              <Star className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Stars</p>
              <p className="text-lg font-bold tabular-nums text-foreground">
                {loading ? "--" : repoStats.stars}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
              <GitFork className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Forks</p>
              <p className="text-lg font-bold tabular-nums text-foreground">
                {loading ? "--" : repoStats.forks}
              </p>
            </div>
          </div>
        </div>

        {/* Contributor Avatars */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              <span className="text-sm">Fetching contributors from GitHub...</span>
            </div>
          </div>
        ) : contributors.length > 0 ? (
          <div className="flex flex-col items-center gap-8">
            {/* Avatar Grid */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {contributors.map((contributor, index) => (
                <a
                  key={contributor.id}
                  href={contributor.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="relative overflow-hidden rounded-full border-2 border-border transition-all duration-300 group-hover:border-primary group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(74,222,128,0.3)]">
                    <img
                      src={contributor.avatar_url}
                      alt={`${contributor.login}'s avatar`}
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-full bg-secondary object-cover"
                      crossOrigin="anonymous"
                    />
                  </div>
                  {/* Tooltip */}
                  <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 rounded-lg border border-border bg-card px-3 py-1.5 opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                    <p className="whitespace-nowrap text-xs font-semibold text-foreground">
                      {contributor.login}
                    </p>
                    <p className="whitespace-nowrap text-[10px] text-muted-foreground">
                      {contributor.contributions} commit{contributor.contributions !== 1 ? "s" : ""}
                    </p>
                    <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-border bg-card" />
                  </div>
                </a>
              ))}

              {/* Join CTA bubble */}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-primary/30 bg-primary/5 transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:scale-110"
              >
                <span className="text-lg font-bold text-primary transition-transform duration-300 group-hover:scale-110">
                  +
                </span>
              </a>
            </div>

            {/* View on GitHub */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-5 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted"
            >
              <ExternalLink className="h-4 w-4" />
              View All on GitHub
            </a>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 py-12 text-center">
            <p className="text-sm text-muted-foreground">
              Be the first to contribute to Root-Net!
            </p>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <ExternalLink className="h-4 w-4" />
              Contribute on GitHub
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
