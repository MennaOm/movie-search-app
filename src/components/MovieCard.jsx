import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'

export default function MovieCard({ movie }) {
  const { imdbID, Title, Year, Poster, Type } = movie
  const { isFavorite, toggleFavorite } = useFavorites()
  const fav = isFavorite(imdbID)

  return (
    <article className="card">
      <Link to={`/movie/${imdbID}`} className="card-media">
        <img
          src={Poster !== 'N/A' ? Poster : 'https://via.placeholder.com/300x445?text=No+Poster'}
          alt={`${Title} poster`}
          loading="lazy"
        />
      </Link>
      <div className="card-body">
        <h3 className="card-title">
          <Link to={`/movie/${imdbID}`}>{Title}</Link>
        </h3>
        <p className="muted">{Year} • {Type}</p>
        <button className={`btn ${fav ? 'btn-ghost' : 'btn-outline'}`}
                onClick={() => toggleFavorite(movie)}>
          {fav ? '★ Remove Favorite' : '☆ Add Favorite'}
        </button>
      </div>
    </article>
  )
}
