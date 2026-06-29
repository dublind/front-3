// Tipos compartidos de la tienda

export type Categoria = 'Computación' | 'Audio' | 'Accesorios' | 'Smartphones'

export interface Producto {
  id: number
  nombre: string
  precio: number
  categoria: Categoria
  imagen: string // emoji usado como imagen (funciona sin conexión)
  descripcion: string
  stock: number
}

// Una línea del carrito: el producto + la cantidad elegida
export interface ItemCarrito {
  producto: Producto
  cantidad: number
}

// Datos del formulario de checkout
export interface DatosCompra {
  nombre: string
  email: string
  direccion: string
  metodoPago: 'tarjeta' | 'transferencia' | 'efectivo'
}
