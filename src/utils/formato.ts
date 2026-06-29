// Formatea un número como precio en pesos chilenos (CLP)
export function formatearPrecio(valor: number): string {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(valor)
}
