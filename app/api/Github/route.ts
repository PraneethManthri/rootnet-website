export async function GET() {
  const res = await fetch(
    "https://api.github.com/repos/PraneethManthri/Root-Net",
    {
      headers: {
        Accept: "application/vnd.github+json",
      },
      next: { revalidate: 60 }, // refresh every 60 seconds
    }
  )

  if (!res.ok) {
    return new Response(JSON.stringify({ error: "Failed to fetch" }), {
      status: 500,
    })
  }

  const repo = await res.json()

  const contributorsRes = await fetch(
    "https://api.github.com/repos/PraneethManthri/Root-Net/contributors",
    { next: { revalidate: 60 } }
  )

  const contributors = await contributorsRes.json()

  return Response.json({
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    contributors: contributors.length,
  })
}