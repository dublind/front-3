import { useCart } from '../context/CartContext'

// Aviso flotante que aparece al agregar un producto. Se oculta solo
// (la lógica del temporizador vive en CartContext).
export function Toast() {
  const { notificacion } = useCart()

  if (!notificacion) return null

  return (
    <div className="toast" role="status" aria-live="polite">
      {notificacion}
    </div>
  )
}
