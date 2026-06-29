import { useCart } from '../context/CartContext'
import { formatearPrecio } from '../utils/formato'

interface CartProps {
  abierto: boolean
  onCerrar: () => void
  onIrCheckout: () => void
}

export function Cart({ abierto, onCerrar, onIrCheckout }: CartProps) {
  const { items, cambiarCantidad, quitar, vaciar, totalItems, totalPrecio } =
    useCart()

  return (
    <>
      {abierto && <div className="overlay" onClick={onCerrar} />}
      <aside className={'carrito' + (abierto ? ' carrito--abierto' : '')}>
        <div className="carrito__header">
          <h2>Tu carrito ({totalItems})</h2>
          <button className="carrito__cerrar" onClick={onCerrar} aria-label="Cerrar">
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <p className="vacio">Tu carrito está vacío. 🛒</p>
        ) : (
          <>
            <ul className="carrito__lista">
              {items.map(({ producto, cantidad }) => (
                <li key={producto.id} className="carrito__item">
                  <span className="carrito__item-img" aria-hidden="true">
                    {producto.imagen}
                  </span>
                  <div className="carrito__item-info">
                    <strong>{producto.nombre}</strong>
                    <span>{formatearPrecio(producto.precio)}</span>
                  </div>
                  <div className="carrito__item-controles">
                    <button
                      onClick={() => cambiarCantidad(producto.id, cantidad - 1)}
                      aria-label="Restar"
                    >
                      −
                    </button>
                    <span>{cantidad}</span>
                    <button
                      onClick={() => cambiarCantidad(producto.id, cantidad + 1)}
                      disabled={cantidad >= producto.stock}
                      aria-label="Sumar"
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="carrito__item-eliminar"
                    onClick={() => quitar(producto.id)}
                    aria-label="Eliminar"
                  >
                    🗑️
                  </button>
                </li>
              ))}
            </ul>

            <div className="carrito__footer">
              <div className="carrito__total">
                <span>Total</span>
                <strong>{formatearPrecio(totalPrecio)}</strong>
              </div>
              <button className="btn btn--primario btn--bloque" onClick={onIrCheckout}>
                Ir a pagar
              </button>
              <button className="btn btn--texto" onClick={vaciar}>
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
