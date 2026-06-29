import { useCart } from '../context/CartContext'

interface HeaderProps {
  onAbrirCarrito: () => void
}

export function Header({ onAbrirCarrito }: HeaderProps) {
  const { totalItems } = useCart()

  return (
    <header className="header">
      <div className="header__logo">
        🛒 <span>TechStore</span>
      </div>
      <button
        className="header__carrito"
        onClick={onAbrirCarrito}
        aria-label="Abrir carrito"
      >
        Carrito
        {totalItems > 0 && (
          <span className="header__badge">{totalItems}</span>
        )}
      </button>
    </header>
  )
}
