import { useState } from 'react'

export default function SearchBar({ onSearch, initialValue = '' }) {
  const [value, setValue] = useState(initialValue)

  function handleSubmit(e) {
    e.preventDefault()
    onSearch?.(value)
  }

  return (
    <form className="searchbar" onSubmit={handleSubmit} role="search" aria-label="Movie search">
      <input
        className="input"
        type="search"
        placeholder="Search movies (e.g., Inception)"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="Search movies"
      />
      <button className="btn" type="submit">Search</button>
    </form>
  )
}
