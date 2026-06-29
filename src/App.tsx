import { useState } from 'react'
import { Header } from './components/Header'
import { ProductList } from './components/ProductList'
import { Cart } from './components/Cart'
import { Checkout } from './components/Checkout'
import { Confirmacion } from './components/Confirmacion'
import { Toast } from './components/Toast'
import { PRODUCTOS } from './data/productos'
import { useCart } from './context/CartContext'

// Vistas posibles de la aplicación (navegación simple sin router)
type Vista = 'catalogo' | 'checkout' | 'confirmacion'

function App() {
  const [vista, setVista] = useState<Vista>('catalogo')
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const { vaciar } = useCart()

  const irCheckout = () => {
    setCarritoAbierto(false)
    setVista('checkout')
  }

  const confirmarPedido = () => {
    vaciar() // limpia el carrito tras la compra
    setVista('confirmacion')
  }

  return (
    <div className="app">
      <Header onAbrirCarrito={() => setCarritoAbierto(true)} />

      <main className="contenido">
        {vista === 'catalogo' && (
          <>
            <div className="hero">
              <h1>Tu tienda de tecnología 🚀</h1>
              <p>Los mejores productos al mejor precio.</p>
            </div>
            <ProductList productos={PRODUCTOS} />
          </>
        )}

        {vista === 'checkout' && (
          <Checkout
            onVolver={() => setVista('catalogo')}
            onPedidoConfirmado={confirmarPedido}
          />
        )}

        {vista === 'confirmacion' && (
          <Confirmacion onVolver={() => setVista('catalogo')} />
        )}
      </main>

      {/* El carrito solo tiene sentido como panel sobre el catálogo */}
      {vista === 'catalogo' && (
        <Cart
          abierto={carritoAbierto}
          onCerrar={() => setCarritoAbierto(false)}
          onIrCheckout={irCheckout}
        />
      )}

      <footer className="footer">
        TechStore · Proyecto Frontend 3 · React + TypeScript + Vite
      </footer>

      <Toast />
    </div>
  )
}

export default App
