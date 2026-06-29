import type { Categoria } from '../types'

export type FiltroCategoria = Categoria | 'Todas'

interface FiltrosProps {
  categorias: FiltroCategoria[]
  categoriaActiva: FiltroCategoria
  onCambiarCategoria: (categoria: FiltroCategoria) => void
  busqueda: string
  onCambiarBusqueda: (texto: string) => void
}

export function Filtros({
  categorias,
  categoriaActiva,
  onCambiarCategoria,
  busqueda,
  onCambiarBusqueda,
}: FiltrosProps) {
  return (
    <div className="filtros">
      <input
        type="search"
        className="filtros__buscador"
        placeholder="🔍 Buscar productos..."
        value={busqueda}
        onChange={(e) => onCambiarBusqueda(e.target.value)}
      />
      <div className="filtros__categorias">
        {categorias.map((cat) => (
          <button
            key={cat}
            className={
              'chip' + (cat === categoriaActiva ? ' chip--activo' : '')
            }
            onClick={() => onCambiarCategoria(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}
