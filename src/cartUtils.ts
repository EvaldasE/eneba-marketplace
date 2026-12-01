export type CartItem = {
  id: number
  name: string
  seller: string
  price: number
}

export function getCart(): CartItem[] {
  return JSON.parse(localStorage.getItem('cart') || '[]')
}

export function addToCart(item: CartItem) {
  const cart = getCart()
  cart.push(item)
  localStorage.setItem('cart', JSON.stringify(cart))
}

export function removeFromCart(index: number) {
  const cart = getCart()
  cart.splice(index, 1)
  localStorage.setItem('cart', JSON.stringify(cart))
}