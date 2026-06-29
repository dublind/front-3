# TechStore — Proyecto Frontend 3

Tienda online con catálogo, carrito de compras y checkout, construida con **React + TypeScript + Vite**.

## Características

- 🛍️ **Catálogo de productos** con tarjetas, precio, stock y categoría.
- 🛒 **Carrito de compras** (panel lateral): agregar, sumar/restar cantidad, eliminar y vaciar. Respeta el stock disponible.
- 🔎 **Filtros y búsqueda**: filtro por categoría y buscador por nombre.
- 💳 **Sección de compra (checkout)**: formulario de datos + resumen del pedido + confirmación.
- 💾 **Persistencia**: el carrito se guarda en `localStorage` y se mantiene al recargar.
- 📱 **Responsive**: se adapta a móvil y escritorio.

## Estructura

```
src/
├── components/        Componentes de UI
│   ├── Header.tsx         Barra superior + contador del carrito
│   ├── ProductList.tsx    Grilla + lógica de filtros/búsqueda
│   ├── ProductCard.tsx    Tarjeta de producto
│   ├── Filtros.tsx        Buscador + chips de categoría
│   ├── Cart.tsx           Panel lateral del carrito
│   ├── Checkout.tsx       Formulario de compra + resumen
│   └── Confirmacion.tsx   Pantalla de pedido confirmado
├── context/
│   └── CartContext.tsx    Estado global del carrito (Context API) + localStorage
├── data/
│   └── productos.ts       Catálogo de ejemplo
├── utils/
│   └── formato.ts         Formato de precio en CLP
├── types.ts               Tipos TypeScript compartidos
├── App.tsx                Orquesta las vistas (catálogo/checkout/confirmación)
└── main.tsx               Punto de entrada
```

## Cómo ejecutarlo localmente

Requiere Node.js 18+ (probado en Node 24).

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar el servidor de desarrollo
npm run dev
```

Luego abrir el navegador en la URL que muestra la consola (por defecto `http://localhost:5173`).

### Otros comandos

```bash
npm run build     # Compila para producción (carpeta dist/)
npm run preview   # Sirve la build de producción localmente
```

## Tecnologías

- **React 18** — librería de UI.
- **TypeScript** — tipado estático.
- **Vite** — bundler y servidor de desarrollo.
- **Context API** — manejo de estado global del carrito.
