import { useState, useEffect } from 'react'

type Order = {
  order_id: number
  created_at: string
  name: string
  price: number
  game_key: string
}

function Orders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('http://localhost:8000/orders.php', {
      credentials: 'include',
    })
      .then(async (response) => {
        if (response.status === 401) {
          window.location.href = '/auth'
          return
        }

        if (!response.ok) {
          throw new Error('Could not load orders')
        }

        setOrders(await response.json())
      })
      .catch(() => setError('Could not load orders'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="store">
      <a href="/">← Back to store</a>

      <h1>My orders</h1>

      {loading && <p>Loading orders...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && orders.length === 0 && (
        <p>No orders yet.</p>
      )}

      {orders.map((order, index) => (
        <article className="order-card" key={index}>
          <p>Order #{order.order_id}</p>
          <h2>{order.name}</h2>
          <p>Price: {Number(order.price).toFixed(2)} €</p>
          <p>{order.created_at}</p>

          <p>Your demo game key:</p>

          <div className="game-key">
            {order.game_key}
          </div>

          <button onClick={() =>
            navigator.clipboard.writeText(order.game_key)
          }>
            Copy key
          </button>
        </article>
      ))}
    </main>
  )
}

export default Orders