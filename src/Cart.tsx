import { useState } from 'react'
import { getCart, removeFromCart } from './cartUtils'

function Cart() {
  const [items, setItems] = useState(getCart)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const total = items.reduce(
    (sum, item) => sum + item.price, 0
  )

  async function checkout() {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        'http://localhost:8000/orders.php',
        {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            offerIds: items.map((item) => item.id),
          }),
        }
      )

      if (response.status === 401) {
        window.location.href = '/auth'
        return
      }

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error)
      }

      localStorage.removeItem('cart')
      window.location.href = '/orders'

    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Checkout failed'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="store">
      <a href="/">← Back to store</a>
      <h1>Shopping cart</h1>

      {items.length === 0 && <p>Your cart is empty.</p>}

      {items.map((item, index) => (
        <article className="offer" key={index}>
          <div>
            <h3>{item.name}</h3>
            <p>{item.seller}</p>
            <strong>{item.price.toFixed(2)} €</strong>
          </div>

          <button
            disabled={loading}
            onClick={() => {
              removeFromCart(index)
              setItems(getCart())
            }}
          >
            Remove
          </button>
        </article>
      ))}

      <h2>Total: {total.toFixed(2)} €</h2>

      <p>Demo payment. No real money is charged.</p>

      {error && <p className="auth-error">{error}</p>}

      <button
        onClick={checkout}
        disabled={items.length === 0 || loading}
      >
        {loading ? 'Processing...' : 'Checkout – Demo payment'}
      </button>
    </main>
  )
}

export default Cart