import MovieCard from './MovieCard.jsx'

export default function MovieList({ movies }) {
  if (!movies?.length) return null
  return (
    <section className="grid">
      {movies.map(m => <MovieCard key={m.imdbID} movie={m} />)}
    </section>
  )
}
