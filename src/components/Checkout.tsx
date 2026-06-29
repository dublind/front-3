import { useState, type FormEvent } from 'react'
import { useCart } from '../context/CartContext'
import { formatearPrecio } from '../utils/formato'
import type { DatosCompra } from '../types'

interface CheckoutProps {
  onVolver: () => void
  onPedidoConfirmado: () => void
}

const DATOS_INICIALES: DatosCompra = {
  nombre: '',
  email: '',
  direccion: '',
  metodoPago: 'tarjeta',
}

export function Checkout({ onVolver, onPedidoConfirmado }: CheckoutProps) {
  const { items, totalPrecio, totalItems } = useCart()
  const [datos, setDatos] = useState<DatosCompra>(DATOS_INICIALES)

  const actualizar = (campo: keyof DatosCompra, valor: string) => {
    setDatos((prev) => ({ ...prev, [campo]: valor }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    // El navegador valida los campos required; aquí confirmamos el pedido.
    onPedidoConfirmado()
  }

  // Si llegamos al checkout sin items (p. ej. recarga), evitamos un formulario inútil
  if (items.length === 0) {
    return (
      <section className="checkout">
        <p className="vacio">No hay productos para comprar.</p>
        <button className="btn btn--primario" onClick={onVolver}>
          Volver a la tienda
        </button>
      </section>
    )
  }

  return (
    <section className="checkout">
      <button className="btn btn--texto" onClick={onVolver}>
        ← Seguir comprando
      </button>
      <h2>Finalizar compra</h2>

      <div className="checkout__grid">
        <form className="checkout__form" onSubmit={onSubmit}>
          <label>
            Nombre completo
            <input
              type="text"
              required
              value={datos.nombre}
              onChange={(e) => actualizar('nombre', e.target.value)}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              required
              value={datos.email}
              onChange={(e) => actualizar('email', e.target.value)}
            />
          </label>
          <label>
            Dirección de envío
            <input
              type="text"
              required
              value={datos.direccion}
              onChange={(e) => actualizar('direccion', e.target.value)}
            />
          </label>
          <label>
            Método de pago
            <select
              value={datos.metodoPago}
              onChange={(e) => actualizar('metodoPago', e.target.value)}
            >
              <option value="tarjeta">Tarjeta de crédito/débito</option>
              <option value="transferencia">Transferencia bancaria</option>
              <option value="efectivo">Efectivo contra entrega</option>
            </select>
          </label>
          <button type="submit" className="btn btn--primario btn--bloque">
            Confirmar pedido · {formatearPrecio(totalPrecio)}
          </button>
        </form>

        <aside className="checkout__resumen">
          <h3>Resumen ({totalItems})</h3>
          <ul>
            {items.map(({ producto, cantidad }) => (
              <li key={producto.id}>
                <span>
                  {producto.imagen} {producto.nombre} × {cantidad}
                </span>
                <span>{formatearPrecio(producto.precio * cantidad)}</span>
              </li>
            ))}
          </ul>
          <div className="checkout__total">
            <span>Total</span>
            <strong>{formatearPrecio(totalPrecio)}</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}
