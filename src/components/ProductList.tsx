import { useMemo, useState } from 'react'
import type { Producto, Categoria } from '../types'
import { ProductCard } from './ProductCard'
import { Filtros, type FiltroCategoria } from './Filtros'

interface ProductListProps {
  productos: Producto[]
}

export function ProductList({ productos }: ProductListProps) {
  const [categoria, setCategoria] = useState<FiltroCategoria>('Todas')
  const [busqueda, setBusqueda] = useState('')

  // Lista única de categorías a partir de los productos
  const categorias = useMemo<FiltroCategoria[]>(() => {
    const unicas = Array.from(
      new Set(productos.map((p) => p.categoria)),
    ) as Categoria[]
    return ['Todas', ...unicas]
  }, [productos])

  // Aplica filtro por categoría + búsqueda por nombre
  const filtrados = useMemo(() => {
    return productos.filter((p) => {
      const coincideCategoria =
        categoria === 'Todas' || p.categoria === categoria
      const coincideBusqueda = p.nombre
        .toLowerCase()
        .includes(busqueda.trim().toLowerCase())
      return coincideCategoria && coincideBusqueda
    })
  }, [productos, categoria, busqueda])

  return (
    <section>
      <Filtros
        categorias={categorias}
        categoriaActiva={categoria}
        onCambiarCategoria={setCategoria}
        busqueda={busqueda}
        onCambiarBusqueda={setBusqueda}
      />

      {filtrados.length === 0 ? (
        <p className="vacio">No se encontraron productos. 🤷</p>
      ) : (
        <div className="grid">
          {filtrados.map((producto) => (
            <ProductCard key={producto.id} producto={producto} />
          ))}
        </div>
      )}
    </section>
  )
}
