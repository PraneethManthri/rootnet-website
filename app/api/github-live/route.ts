import { getCache } from "@/lib/githubCache"

export async function GET() {
  return Response.json(getCache())
}