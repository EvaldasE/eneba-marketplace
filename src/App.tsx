import { useState } from 'react'
import './App.css'

const games = [
  { id: 1, name: 'Minecraft', platform: 'PC', price: 19.99 },
  { id: 2, name: 'Stardew Valley', platform: 'PC', price: 12.99 },
  { id: 3, name: 'Terraria', platform: 'PC', price: 9.99 },
]

function App() {
  const [search, setSearch] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortOrder, setSortOrder] = useState('')

  const filteredGames = games.filter((game) => {
    const matchesSearch = game.name
      .toLowerCase()
      .includes(search.trim().toLowerCase())

    const matchesPrice =
      maxPrice === '' || game.price <= Number(maxPrice)

    return matchesSearch && matchesPrice
  })

  const sortedGames = [...filteredGames]

  if (sortOrder === 'price-asc') {
    sortedGames.sort((a, b) => a.price - b.price)
  } else if (sortOrder === 'price-desc') {
    sortedGames.sort((a, b) => b.price - a.price)
  }

  return (
    <>
      <header className="header">
        <a className="logo" href="/">Eneba Marketplace</a>

        <input
          className="search"
          type="search"
          placeholder="Search for games..."
          aria-label="Search for games"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </header>

      <main className="store">
        <h1>Games</h1>
        <label>
          Max price:{' '}
          <select
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
          >
            <option value="">Any price</option>
            <option value="10">10 €</option>
            <option value="15">15 €</option>
            <option value="20">20 €</option>
          </select>
        </label>

        <label>
          Sort by:{' '}
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="">Default</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
        
        <div className="game-grid">
          {sortedGames.map((game) => (
            <article className="game-card" key={game.id}>
              <h2>{game.name}</h2>
              <p>{game.platform} · Global</p>
              <strong>
                {game.price.toLocaleString('lt-LT', {
                  style: 'currency',
                  currency: 'EUR',
                })}
              </strong>
            </article>
          ))}
        </div>

        {filteredGames.length === 0 && (
          <p>No games found.</p>
        )}
      </main>
    </>
  )
}

export default App