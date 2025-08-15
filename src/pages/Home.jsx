import { useEffect, useRef, useState } from 'react'
import SearchBar from '../components/SearchBar.jsx'
import MovieList from '../components/MovieList.jsx'
import Spinner from '../components/Spinner.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { searchMovies } from '../api/omdb.js'

export default function Home() {
  const [query, setQuery] = useState('Avengers')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const abortRef = useRef(null)

  useEffect(() => {
    // Fetch when query changes
    if (!query.trim()) { setMovies([]); setError(''); return }
    setLoading(true); setError('')

    if (abortRef.current) abortRef.current.abort()
    const ctrl = new AbortController()
    abortRef.current = ctrl

    searchMovies(query, { signal: ctrl.signal })
      .then(data => {
        if (data.Response === 'False') {
          setMovies([])
          setError(data.Error || 'No results')
        } else {
          setMovies(data.Search || [])
        }
      })
      .catch(err => {
        if (err.name !== 'AbortError') setError(err.message)
      })
      .finally(() => setLoading(false))

    return () => ctrl.abort()
  }, [query])

  return (
    <div className="stack-lg">
      <SearchBar onSearch={setQuery} initialValue={query} />

      {loading && <Spinner />}
      {error && !loading && <ErrorMessage message={error} />}
      {!loading && !error && <MovieList movies={movies} />}
    </div>
  )
}
