import { useState, useEffect } from 'react'
import './App.css'
import Cart from './Cart'
import { addToCart } from './cartUtils'

type Game = {
  id: number
  name: string
  platform: string
  region: string
  price: number
}

const offers = [
  { id: 1, gameId: 1, seller: 'Demo Store A', price: 19.99 },
  { id: 2, gameId: 1, seller: 'Demo Store B', price: 21.49 },
  { id: 3, gameId: 2, seller: 'Demo Store A', price: 12.99 },
  { id: 4, gameId: 3, seller: 'Demo Store B', price: 9.99 },
]

function App() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('http://localhost:8000/')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load games')
        }
        return response.json()
      })
      .then((data: Game[]) => setGames(data))
      .catch(() => setError('Could not load games'))
      .finally(() => setLoading(false))
  }, [])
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

  if (loading) {
    return <p>Loading games...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  if (window.location.pathname === '/cart') {
    return <Cart />
  }
  const productMatch = window.location.pathname.match(/^\/product\/(\d+)$/)

  if (productMatch) {
    const productId = Number(productMatch[1])
    const game = games.find((game) => game.id === productId)
    const gameOffers = offers.filter((offer) => offer.gameId === productId)

    if (!game) {
      return (
        <main className="store">
          <h1>Product not found</h1>
          <a href="/">Back to store</a>
        </main>
      )
    }

    return (
      <main className="store">
        <a href="/">← Back to store</a>

        <h1>{game.name}</h1>
        <p>{game.platform} · Global</p>

        <strong>
          {game.price.toLocaleString('lt-LT', {
            style: 'currency',
            currency: 'EUR',
          })}
        </strong>
        <h2>Seller offers</h2>

        {gameOffers.map((offer) => (
          <article className="offer" key={offer.id}>
            <span>{offer.seller}</span>
            <button onClick={() => {
              addToCart({
                id: offer.id,
                name: game.name,
                seller: offer.seller,
                price: offer.price,
              })

              window.location.href = '/cart'
            }}>
              Add to cart
            </button>

            <strong>
              {offer.price.toLocaleString('lt-LT', {
                style: 'currency',
                currency: 'EUR',
              })}
            </strong>
          </article>
        ))}

        {gameOffers.length === 0 && <p>No offers available.</p>}


      </main>
    )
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
        <a className="cart-link" href="/cart">
          🛒 Cart
        </a>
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
              <h2>
                <a href={`/product/${game.id}`}>
                  {game.name}
                </a>
              </h2>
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