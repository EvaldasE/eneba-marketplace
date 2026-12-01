import { useState } from 'react'
import { getCart, removeFromCart } from './cartUtils'

function Cart() {
  const [items, setItems] = useState(getCart)

  const total = items.reduce(
    (sum, item) => sum + item.price, 0
  )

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

          <button onClick={() => {
            removeFromCart(index)
            setItems(getCart())
          }}>
            Remove
          </button>
        </article>
      ))}

      <h2>Total: {total.toFixed(2)} €</h2>
    </main>
  )
}

export default Cart