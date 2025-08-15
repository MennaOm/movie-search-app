import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem('favorites')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  function toggleFavorite(movie) {
    setFavorites(prev => {
      const exists = prev.some(m => m.imdbID === movie.imdbID)
      return exists ? prev.filter(m => m.imdbID !== movie.imdbID) : [movie, ...prev]
    })
  }

  function isFavorite(imdbID) {
    return favorites.some(m => m.imdbID === imdbID)
  }

  const value = useMemo(() => ({ favorites, toggleFavorite, isFavorite }), [favorites])

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
