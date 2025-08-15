const API_KEY = import.meta.env.VITE_OMDB_API_KEY
const BASE = 'https://www.omdbapi.com/'


export async function searchMovies(query, { signal } = {}) {
  if (!query?.trim()) return { Search: [], totalResults: 0, Response: 'False', Error: 'Empty query' }
  const url = `${BASE}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Network error: ${res.status}`)
  const data = await res.json()
  return data
}


export async function getMovieDetails(imdbID, { signal } = {}) {
  const url = `${BASE}?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Network error: ${res.status}`)
  const data = await res.json()
  return data
}
