import { useState, useEffect } from 'react'
import './App.css'
import Cart from './Cart'
import { addToCart } from './cartUtils'
import Auth from './Auth'
import Orders from './Orders'
import Fuse from 'fuse.js'
import Home from './Home'


type Game = {
  id: number
  name: string
  platform: string
  region: string
  price: number
  image: string
}

type Offer = {
  id: number
  gameId: number
  seller: string
  price: number
}

function App() {
  const [platform, setPlatform] = useState('all')
  const [region, setRegion] = useState('all')
  const [offers, setOffers] = useState<Offer[]>([])
  const [offersError, setOffersError] = useState('')


  useEffect(() => {
    fetch('http://localhost:8000/offers.php')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load offers')
        }
        return response.json()
      })
      .then((data: Offer[]) => setOffers(data))
      .catch(() => setOffersError('Could not load offers'))
  }, [])

  const [user, setUser] = useState<{
    id: number
    email: string
  } | null>(null)

  useEffect(() => {
    fetch('http://localhost:8000/auth.php?action=me', {
      credentials: 'include',
    })
      .then((response) => response.json())
      .then((data) => setUser(data.user))
      .catch(console.error)
  }, [])

  async function logout() {
    const response = await fetch(
      'http://localhost:8000/auth.php?action=logout',
      {
        method: 'POST',
        credentials: 'include',
      }
    )

    if (response.ok) {
      setUser(null)
      window.location.href = '/'
    }
  }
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

  const fuse = new Fuse(games, {
    keys: ['name'],
    threshold: 0.35,
    ignoreLocation: true,
  })

  const searchedGames = search.trim()
    ? fuse.search(search).map((result) => result.item)
    : games

  const filteredGames = searchedGames.filter((game) => {
    const matchesPrice =
      maxPrice === '' ||
      maxPrice === 'all' ||
      game.price <= Number(maxPrice)

    const matchesPlatform =
      platform === 'all' || game.platform === platform

    const matchesRegion =
      region === 'all' || game.region === region

    return matchesPrice && matchesPlatform && matchesRegion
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

  if (window.location.pathname === '/orders') {
    return <Orders />
  }

  if (window.location.pathname === '/auth') {
    return <Auth />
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
          {!search.trim() && <Home />}

          <div id="catalog"></div>
          <h1>Product not found</h1>
          <a href="/">Back to store</a>
        </main>
      )
    }

    return (
      <main className="store">
        <a href="/">← Back to store</a>

        <h1>{game.name}</h1>
        <p>{game.platform} · {game.region}</p>

        <strong>
          {game.price.toLocaleString('lt-LT', {
            style: 'currency',
            currency: 'EUR',
          })}
        </strong>
        <h2>Seller offers</h2>
        {offersError && <p>{offersError}</p>}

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
        {user ? (
          <>
            <span>{user.email}</span>
            <button onClick={logout}>Log out</button>
          </>
        ) : (
          <a className="cart-link" href="/auth">
            Log in
          </a>
        )}

        {user && (
          <a className="cart-link" href="/orders">
            My orders
          </a>
        )}

      </header>

      <main className="store">
        {!search.trim() && <Home />}

        <div id="catalog"></div>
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

        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
        >
          <option value="all">All platforms</option>
          {[...new Set(games.map((game) => game.platform))]
            .map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
        </select>

        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          <option value="all">All regions</option>
          {[...new Set(games.map((game) => game.region))]
            .map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
        </select>

        <div className="game-grid">
          {sortedGames.map((game) => (
            <article className="game-card" key={game.id}>
              <img
                className="game-cover"
                src={game.image}
                alt={game.name}
                loading="lazy"
              />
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