import type { Producto } from '../types'
import { useCart } from '../context/CartContext'
import { formatearPrecio } from '../utils/formato'

interface ProductCardProps {
  producto: Producto
}

export function ProductCard({ producto }: ProductCardProps) {
  const { agregar, items } = useCart()

  const enCarrito = items.find((i) => i.producto.id === producto.id)
  const sinStock = producto.stock === 0
  const maximoAlcanzado = (enCarrito?.cantidad ?? 0) >= producto.stock

  return (
    <article className="card">
      <div className="card__imagen" aria-hidden="true">
        {producto.imagen}
      </div>
      <div className="card__body">
        <span className="card__categoria">{producto.categoria}</span>
        <h3 className="card__nombre">{producto.nombre}</h3>
        <p className="card__descripcion">{producto.descripcion}</p>
        <div className="card__footer">
          <span className="card__precio">{formatearPrecio(producto.precio)}</span>
          {sinStock ? (
            <span className="card__agotado">Agotado</span>
          ) : (
            <button
              className="btn btn--primario"
              onClick={() => agregar(producto)}
              disabled={maximoAlcanzado}
            >
              {maximoAlcanzado ? 'Máx. stock' : 'Agregar'}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
