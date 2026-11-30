import { useState } from 'react'
import './App.css'

const games = [
  { id: 1, name: 'Minecraft', platform: 'PC', price: '19,99 €' },
  { id: 2, name: 'Stardew Valley', platform: 'PC', price: '12,99 €' },
  { id: 3, name: 'Terraria', platform: 'PC', price: '9,99 €' },
]

function App() {
  const [search, setSearch] = useState('')

  const filteredGames = games.filter((game) =>
    game.name.toLowerCase().includes(search.trim().toLowerCase())
  )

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

        <div className="game-grid">
          {filteredGames.map((game) => (
            <article className="game-card" key={game.id}>
              <h2>{game.name}</h2>
              <p>{game.platform} · Global</p>
              <strong>{game.price}</strong>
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