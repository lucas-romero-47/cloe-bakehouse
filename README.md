# Clöe Bakehouse — Landing Page

Landing page para **Clöe Bakehouse**, cafetería artesanal y pastelería 100% casera ubicada en Ramos Mejía, GBA Oeste. Construida con React 18 + Vite, sin backend ni CMS.

## Stack

- **React 18** + **Vite 7**
- CSS Modules (sin framework de estilos)
- Context API para el carrito
- Google Fonts: Bodoni Moda (display) + DM Sans (body)

## Estructura del proyecto

```
src/
├── components/
│   ├── Header/
│   ├── Hero/
│   ├── About/
│   ├── Menu/
│   ├── Gallery/
│   ├── FAQ/
│   ├── Services/
│   ├── Location/
│   ├── Cart/          # CartFab + CartDrawer
│   ├── WhatsAppButton/
│   └── Footer/
├── context/
│   └── CartContext.jsx
├── data/              # Todo el contenido editable vive aquí
│   ├── content.js     # About, servicios, ubicación, galería, links sociales
│   ├── menuData.js    # Categorías e ítems del menú
│   └── faqData.js     # Preguntas frecuentes
└── utils/
    └── reveal.js      # Animaciones de scroll
```

## Paleta de colores

| Token | Hex | Uso |
|---|---|---|
| `--espresso` | `#474646` | Secciones oscuras, tipografía principal |
| `--chalk` | `#a09f9f` | Fondos intermedios |
| `--cream` | `#f2f2f2` | Texto claro, secciones claras |
| `--caramel` | `#d2b07d` | CTAs y acentos |
| `--roast` | `#5a5959` | Grises medios |

## Cómo editar el contenido

El contenido está desacoplado de los componentes. Para actualizar textos, menú o reseñas, editar únicamente los archivos en `src/data/`:

- **Menú** → `src/data/menuData.js`
- **Reseñas** → `src/data/reviewsData.js`
- **About, servicios, galería, redes** → `src/data/content.js`
- **FAQ** → `src/data/faqData.js`

## Comandos

```bash
npm install       # Instalar dependencias
npm run dev       # Servidor de desarrollo (localhost:5173)
npm run build     # Build de producción (dist/)
npm run preview   # Preview del build
```

## Deploy

Desplegado en [Vercel](https://vercel.com). Conectar el repositorio y Vercel detecta Vite automáticamente.

---

Desarrollado por [Lucas Agustín Romero](https://lucas-romero-mi-portfolio.vercel.app/)
