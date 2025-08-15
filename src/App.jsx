import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import MovieDetails from './pages/MovieDetails.jsx'
import { useFavorites } from './context/FavoritesContext.jsx'

export default function App() {
  const { favorites } = useFavorites()

  return (
    <div className="app">
      <header className="container header">
        <Link to="/" className="brand"> Movie Search</Link>
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <span className="badge">Favorites: {favorites.length}</span>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:imdbID" element={<MovieDetails />} />
        </Routes>
      </main>

      <footer className="container footer">
        <small>OMDb API • React Router • Vite</small>
      </footer>
    </div>
  )
}
