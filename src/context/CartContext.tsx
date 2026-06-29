import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ItemCarrito, Producto } from '../types'

const STORAGE_KEY = 'techstore-carrito'

interface CartContextType {
  items: ItemCarrito[]
  agregar: (producto: Producto) => void
  quitar: (id: number) => void
  cambiarCantidad: (id: number, cantidad: number) => void
  vaciar: () => void
  totalItems: number
  totalPrecio: number
  notificacion: string | null
}

const CartContext = createContext<CartContextType | undefined>(undefined)

// Lee el carrito guardado en localStorage (persistencia entre recargas)
function leerCarritoInicial(): ItemCarrito[] {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY)
    return guardado ? (JSON.parse(guardado) as ItemCarrito[]) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>(leerCarritoInicial)
  const [notificacion, setNotificacion] = useState<string | null>(null)

  // Cada vez que cambia el carrito, lo persistimos
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  // El toast se oculta solo a los 2 segundos
  useEffect(() => {
    if (!notificacion) return
    const id = setTimeout(() => setNotificacion(null), 2000)
    return () => clearTimeout(id)
  }, [notificacion])

  const agregar = (producto: Producto) => {
    setItems((prev) => {
      const existente = prev.find((i) => i.producto.id === producto.id)
      if (existente) {
        // No superar el stock disponible
        if (existente.cantidad >= producto.stock) return prev
        return prev.map((i) =>
          i.producto.id === producto.id
            ? { ...i, cantidad: i.cantidad + 1 }
            : i,
        )
      }
      return [...prev, { producto, cantidad: 1 }]
    })
    setNotificacion(`${producto.nombre} agregado al carrito 🛒`)
  }

  const quitar = (id: number) => {
    setItems((prev) => prev.filter((i) => i.producto.id !== id))
  }

  const cambiarCantidad = (id: number, cantidad: number) => {
    setItems((prev) =>
      prev
        .map((i) => {
          if (i.producto.id !== id) return i
          const acotada = Math.max(0, Math.min(cantidad, i.producto.stock))
          return { ...i, cantidad: acotada }
        })
        // Si la cantidad llega a 0, se elimina la línea
        .filter((i) => i.cantidad > 0),
    )
  }

  const vaciar = () => setItems([])

  const totalItems = useMemo(
    () => items.reduce((acc, i) => acc + i.cantidad, 0),
    [items],
  )

  const totalPrecio = useMemo(
    () => items.reduce((acc, i) => acc + i.producto.precio * i.cantidad, 0),
    [items],
  )

  const value: CartContextType = {
    items,
    agregar,
    quitar,
    cambiarCantidad,
    vaciar,
    totalItems,
    totalPrecio,
    notificacion,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// Hook para consumir el carrito desde cualquier componente
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
