"use client"

import { useEffect, useState } from "react"
import { Users, Star, Github } from "lucide-react"

export function ContributorsSection() {
  const [data, setData] = useState({
    stars: 0,
    forks: 0,
    contributors: 0,
  })

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/github-live")
      const json = await res.json()
      setData(json)
    }

    load()

    const interval = setInterval(load, 5000) // refresh UI every 5 sec
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="contributors" className="py-28 text-center">
      <div className="mx-auto max-w-6xl px-6">

        <h2 className="mb-16 text-4xl font-bold text-foreground">
          Live GitHub Activity
        </h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">

          <div className="rounded-2xl border border-primary/30 bg-card/60 p-10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-primary/30 hover:shadow-2xl">
            <Users className="mx-auto mb-4 h-10 w-10 text-primary" />
            <p className="text-4xl font-bold text-primary">{data.contributors}</p>
            <p className="text-sm text-muted-foreground mt-2">Contributors</p>
          </div>

          <div className="rounded-2xl border border-primary/30 bg-card/60 p-10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-primary/30 hover:shadow-2xl">
            <Star className="mx-auto mb-4 h-10 w-10 text-primary" />
            <p className="text-4xl font-bold text-primary">{data.stars}</p>
            <p className="text-sm text-muted-foreground mt-2">Stars</p>
          </div>

          <div className="rounded-2xl border border-primary/30 bg-card/60 p-10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-primary/30 hover:shadow-2xl">
            <Github className="mx-auto mb-4 h-10 w-10 text-primary" />
            <p className="text-4xl font-bold text-primary">{data.forks}</p>
            <p className="text-sm text-muted-foreground mt-2">Forks</p>
          </div>

        </div>
      </div>
    </section>
  )
}