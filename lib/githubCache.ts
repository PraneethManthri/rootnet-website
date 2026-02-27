type GitHubStats = {
  stars: number
  forks: number
  contributors: number
}

let cache: GitHubStats = {
  stars: 0,
  forks: 0,
  contributors: 0,
}

export function getCache() {
  return cache
}

export function setCache(newData: GitHubStats) {
  cache = newData
}