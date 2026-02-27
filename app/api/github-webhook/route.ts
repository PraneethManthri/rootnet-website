export const runtime = "nodejs"

import crypto from "crypto"
import { setCache } from "@/lib/githubCache"

export async function POST(req: Request) {
  const signature = req.headers.get("x-hub-signature-256")
  const event = req.headers.get("x-github-event")
  const bodyText = await req.text()

  const secret = process.env.GITHUB_WEBHOOK_SECRET || ""

  // Verify signature
  const hmac = crypto.createHmac("sha256", secret)
  hmac.update(bodyText)
  const digest = "sha256=" + hmac.digest("hex")

  if (signature !== digest) {
    return new Response("Invalid signature", { status: 401 })
  }

  // Handle GitHub ping event
  if (event === "ping") {
    return new Response("Webhook connected successfully", { status: 200 })
  }

  const payload = JSON.parse(bodyText)

  if (!payload.repository) {
    return new Response("No repository data", { status: 400 })
  }

  const repoUrl = payload.repository.url

  const repoRes = await fetch(repoUrl)
  const repo = await repoRes.json()

  const contributorsRes = await fetch(`${repoUrl}/contributors`)
  const contributors = await contributorsRes.json()

  setCache({
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    contributors: contributors.length,
  })

  return new Response("Updated", { status: 200 })
}