interface ConfirmacionProps {
  onVolver: () => void
}

export function Confirmacion({ onVolver }: ConfirmacionProps) {
  return (
    <section className="confirmacion">
      <div className="confirmacion__check">✅</div>
      <h2>¡Pedido confirmado!</h2>
      <p>
        Gracias por tu compra. Te enviamos un correo con el detalle de tu pedido.
      </p>
      <button className="btn btn--primario" onClick={onVolver}>
        Volver a la tienda
      </button>
    </section>
  )
}
