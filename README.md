# Multas Tucumán — Municipios Asociados

Página de aterrizaje (landing page) para el futuro dominio **multastucuman.com.ar**, con presencia clara de las identidades municipales participantes de la provincia de Tucumán, Argentina.

Construida con **Vite + TypeScript + CSS moderno**, incluye animaciones de entrada, fondo animado, efectos de scroll reveal, parallax y botones magnéticos.

---

## ✨ Características

### Visuales
- **Fondo animado** con blobs de color difuminados (green, pink, blue, gold, coral) que flotan lentamente, más una rejilla sutil que se desplaza.
- **Animaciones de entrada** en cascada para el título, subtítulos y la galería de logos.
- **Scroll reveal**: las tarjetas y secciones aparecen suavemente al entrar en el viewport (IntersectionObserver).
- **Efecto parallax** en la galería de logos al hacer scroll.
- **Botones magnéticos**: el botón principal y los enlaces del nav siguen sutilmente al cursor.
- **Brillo rotatorio (shine sweep)** sobre los logos al hacer hover.
- **Hover states** en tarjetas y marcos de logo: elevación, sombra y escala.
- **Respeto a `prefers-reduced-motion`** para accesibilidad.

### Técnicas
- **TypeScript estricto** con `strict: true`.
- Generación dinámica de las tarjetas de municipios desde una fuente de datos tipada (`Municipality`).
- Fácilmente extensible: agregar un municipio nuevo solo requiere sumar una entrada al array.
- Optimización de rendimiento con `IntersectionObserver`, `requestAnimationFrame` y animaciones GPU-friendly (`transform`, `opacity`).

---

## 🚀 Requisitos previos

- **Node.js** 18 o superior
- **npm** (incluido con Node.js)

Verifica tus versiones:

```bash
node -v
npm -v
```

---

## 📦 Instalación

Clona o copia el proyecto, entra a la carpeta e instala dependencias:

```bash
cd multatucuman
npm install
```

---

## 🧑‍💻 Desarrollo

Levanta el servidor de desarrollo de Vite con recarga en caliente:

```bash
npm run dev
```

El sitio estará disponible en `http://localhost:3000` (se abre automáticamente).

---

## 🏗️ Compilación de producción

Compila el TypeScript y genera el build estático optimizado:

```bash
npm run build
```

El resultado se escribe en la carpeta `dist/`.

Para previsualizar el build de producción localmente:

```bash
npm run preview
```

---

## 🧰 Scripts disponibles

| Script             | Descripción                                              |
| ------------------ | -------------------------------------------------------- |
| `npm run dev`      | Servidor de desarrollo con HMR (hot module replacement)  |
| `npm run build`    | Typecheck (`tsc`) + build de producción (`vite build`)   |
| `npm run preview`  | Sirve el build de producción localmente                  |

---

## 📁 Estructura del proyecto

```
multatucuman/
├── index.html                 # Marcado principal (metadatos + shell de la página)
├── package.json               # Dependencias y scripts
├── tsconfig.json              # Configuración de TypeScript (strict)
├── vite.config.ts             # Configuración de Vite (root, output, dev server)
├── src/
│   ├── main.ts                # Punto de entrada: datos de municipios, generación de DOM y efectos
│   └── styles/
│       └── main.css           # Todo el estilo: fondo animado, animaciones, responsive
└── assets/                    # Logos de los municipios participantes
    ├── banda-rio-sali.png
    ├── lules.webp
    ├── tafi-viejo.png
    └── aguilares.avif
```

---

## 🗂️ Fuente de datos de municipios

Los municipios se definen en `src/main.ts` como un array tipado y `as const`:

```ts
const municipalities = [
  {
    id: 'banda-rio-sali',
    name: 'Banda del Rio Sali',
    logo: '/assets/banda-rio-sali.png',
    color: '#24aa91',
    accentClass: 'accent-green'
  },
  // ...
] as const
```

Para **agregar un municipio nuevo**:
1. Copia su logo a `assets/`.
2. Agrega una entrada al array en `src/main.ts` (con su `accentClass` y color).
3. Añade la clase de acento correspondiente en `src/styles/main.css` si no existe.

Las tarjetas y la galería del hero se generan automáticamente a partir de este array.

---

## 🎨 Personalización visual

Las variables de color y sombras viven en `:root` de `src/styles/main.css`:

```css
:root {
  --bg: #f6f8fb;
  --ink: #0d1d2b;
  --green: #24aa91;
  --pink: #df4a99;
  --blue: #2ca9dc;
  --gold: #f3c43f;
  --coral: #ef5844;
  ...
}
```

El fondo animado se compone de:
- `.animated-bg` — contenedor fijo con el degradado base.
- `.blob-1`, `.blob-2`, `.blob-3` — esferas de color difuminadas que flotan.
- `.grid-lines` — rejilla que se desplaza lentamente.

Ajusta colores, tamaños, duraciones y delays directamente en estas reglas.

---

## 🔍 SEO y Open Graph

`index.html` ya incluye:
- `<title>` descriptivo
- `meta description`
- `link canonical`
- Open Graph (`og:title`, `og:description`, `og:url`, `og:type`)
- Favicon inline en SVG con la marca `MT`

> Nota: `multastucuman.com.ar` está configurado como dominio canónico; el dominio real aún está en proceso de implementación.

---

## 📡 Despliegue

El proyecto es estático: el contenido de `dist/` puede servirse desde cualquier hosting estático (Nginx, GitHub Pages, Netlify, Vercel, Dokploy, etc.).

### Despliegue con Nginx

```nginx
server {
    listen 80;
    server_name multastucuman.com.ar;

    root /ruta/a/dist;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

---

## ♿ Accesibilidad

- HTML semántico: `header`, `nav`, `main`, `section`, `article`, `footer`, `figure`.
- ARIA: `aria-label`, `aria-labelledby`, `aria-hidden` en el fondo decorativo.
- `alt` descriptivo en todas las imágenes.
- Navegación por anclas suave (`scroll-behavior: smooth`).
- Soporte de `prefers-reduced-motion` para reducir/desactivar animaciones.
- Contraste y foco visibles.

---

## 🛠️ Posibles mejoras futuras

- [ ] Agregar más municipios participantes
- [ ] Dark mode explícito (con toggle)
- [ ] Sección de contacto / formulario
- [ ] Animaciones más avanzadas con librerías (GSAP, motion)
- [ ] Generación de `sitemap.xml` y `robots.txt`
- [ ] Pruebas unitarias (Vitest)
- [ ] Linting y formateo (ESLint + Prettier)

---

## 📄 Licencia

Privado / uso interno. Todos los logos pertenecen a sus respectivas municipalidades.

---

## 📞 Contacto

Proyecto de la provincia de Tucumán, Argentina, para la futura plataforma **multastucuman.com.ar**.
