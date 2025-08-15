import { useEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Spinner from '../components/Spinner.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { getMovieDetails } from '../api/omdb.js'
import { useFavorites } from '../context/FavoritesContext.jsx'

export default function MovieDetails() {
  const { imdbID } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const abortRef = useRef(null)
  const { isFavorite, toggleFavorite } = useFavorites()

  useEffect(() => {
    setLoading(true); setError('')

    if (abortRef.current) abortRef.current.abort()
    const ctrl = new AbortController()
    abortRef.current = ctrl

    getMovieDetails(imdbID, { signal: ctrl.signal })
      .then(data => {
        if (data.Response === 'False') {
          setError(data.Error || 'Movie not found')
          setMovie(null)
        } else {
          setMovie(data)
        }
      })
      .catch(err => {
        if (err.name !== 'AbortError') setError(err.message)
      })
      .finally(() => setLoading(false))

    return () => ctrl.abort()
  }, [imdbID])

  if (loading) return <Spinner />
  if (error) return <ErrorMessage message={error} />
  if (!movie) return null

  const fav = isFavorite(movie.imdbID)

  return (
    <article className="details">
      <Link to="/" className="btn btn-outline">← Back</Link>

      <div className="details-hero">
        <img
          className="details-poster"
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x445?text=No+Poster'}
          alt={`${movie.Title} poster`}
        />
        <div className="details-meta">
          <h1>{movie.Title}</h1>
          <p className="muted">{movie.Year} • {movie.Rated} • {movie.Runtime}</p>
          <p>{movie.Genre}</p>
          <p><strong>IMDb:</strong> {movie.imdbRating} ({movie.imdbVotes} votes)</p>
          <button className={`btn ${fav ? 'btn-ghost' : 'btn-outline'}`}
                  onClick={() => toggleFavorite({
                    imdbID: movie.imdbID,
                    Title: movie.Title,
                    Year: movie.Year,
                    Poster: movie.Poster,
                    Type: movie.Type || 'movie'
                  })}>
            {fav ? '★ Remove Favorite' : '☆ Add Favorite'}
          </button>
        </div>
      </div>

      <section className="details-section">
        <h2>Plot</h2>
        <p>{movie.Plot}</p>
      </section>

      <section className="details-grid">
        <div>
          <h3>Director</h3>
          <p>{movie.Director}</p>
        </div>
        <div>
          <h3>Actors</h3>
          <p>{movie.Actors}</p>
        </div>
        <div>
          <h3>Language</h3>
          <p>{movie.Language}</p>
        </div>
        <div>
          <h3>Awards</h3>
          <p>{movie.Awards}</p>
        </div>
      </section>
    </article>
  )
}
