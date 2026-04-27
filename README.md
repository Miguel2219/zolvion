# Zolvion — Landing Page

> **IA para el negocio real.** · *AI for the real business.*
>
> Landing page oficial de Zolvion, construida con Astro + Tailwind. Estilo dark con acento naranja eléctrico (`#FF6B00`), glassmorphism, bilingüe (ES/EN) y optimizada para conversión en el mercado colombiano.

---

## Stack

| Capa | Herramienta | Por qué |
| --- | --- | --- |
| Framework | **Astro 4** | Landing estática, SEO óptimo, mínimo JS, i18n nativo. |
| Estilos | **Tailwind CSS + CSS variables** | Utilidades sobre tokens semánticos. Todos los colores viven en `src/styles/variables.css` — nunca hardcoded. |
| Tipografía | **Space Grotesk** (display) + **Inter** (body) | Servidos vía Google Fonts con `display=swap`. |
| i18n | **Astro i18n + JSON** | Rutas `/` (ES, default) y `/en/` (inglés). Diccionarios en `src/i18n/{es,en}/common.json`. |
| Animaciones | **IntersectionObserver + CSS** | Zero-dependency, GPU-friendly (solo `transform`/`opacity`), respeta `prefers-reduced-motion`. |
| Iconos | **SVG inline (Lucide-style)** | Sin emojis. Stroke consistente. Ver `src/components/ui/Icon.astro`. |
| SEO | `@astrojs/sitemap` + JSON-LD + hreflang | Sitemap multi-locale generado automáticamente. |

---

## Requisitos

- Node.js **18.17+** (recomendado 20 LTS)
- npm, pnpm o yarn

---

## Cómo correr el proyecto localmente

```bash
# 1) Instalar dependencias
cd zolvion-web
npm install

# 2) Servidor de desarrollo (http://localhost:4321)
npm run dev

# 3) Build de producción (genera /dist)
npm run build

# 4) Preview del build
npm run preview
```

### Scripts disponibles

| Script | Descripción |
| --- | --- |
| `npm run dev` | Servidor dev con HMR en `http://localhost:4321`. |
| `npm run build` | Compila el sitio a `/dist` (HTML estático). |
| `npm run preview` | Sirve el `/dist` para verificar el build. |
| `npm run astro` | Acceso directo al CLI de Astro. |

---

## Estructura del proyecto

```
zolvion-web/
├── public/
│   ├── images/
│   │   ├── logo/         # zolvion-logo.svg
│   │   ├── services/
│   │   └── team/         # Fotos de testimonios
│   ├── fonts/            # Fuentes self-hosted (opcional)
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/       # Header, Footer, LanguageSwitcher
│   │   ├── sections/     # Hero, Services, HowWeWork, Products, Reviews, About, Contact
│   │   └── ui/           # Button, GlassCard, SectionHeader, WhatsAppButton, Icon
│   ├── i18n/
│   │   ├── es/common.json
│   │   ├── en/common.json
│   │   └── ui.ts         # Helper `t(lang)` + `localizedPath`
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro   # Landing en español (default)
│   │   └── en/
│   │       └── index.astro
│   └── styles/
│       ├── variables.css # Design tokens (colores, tipografía, sombras, motion)
│       ├── global.css    # Reset, tipografía base, componentes (.btn, .glass, .field)
│       └── animations.css# Keyframes + scroll-reveal
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── package.json
```

---

## Sistema de diseño

### Tokens de color (`src/styles/variables.css`)

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-background` | `#0a0a1a` | Fondo principal |
| `--color-accent` | `#FF6B00` | Naranja eléctrico (CTAs, acentos) |
| `--color-accent-hover` | `#FF8A33` | Estado hover |
| `--color-foreground` | `#F4F5FB` | Texto principal |
| `--color-muted-foreground` | `#A0A3B8` | Texto secundario |
| `--glass-bg` | `rgba(255,255,255,0.05)` | Fondo glassmorphism |
| `--glass-border` | `rgba(255,255,255,0.10)` | Borde glass |
| `--blur-glass` | `16px` | Intensidad del `backdrop-filter` |

**Regla:** Los componentes **nunca** usan hex hardcoded. Siempre consumen variables o clases utilitarias.

### Glassmorphism

Todas las tarjetas usan la clase `.glass` (y `.glass-interactive` si deben responder al hover):
- `backdrop-filter: blur(16px)`
- Borde semi-transparente
- Sombra suave `0 8px 24px rgba(0,0,0,0.3)`

### Animaciones scroll

Elementos con el atributo `data-reveal` se animan al entrar en viewport.

```astro
<div data-reveal>Se desvanece al aparecer</div>
<div data-reveal="left">Desde la izquierda</div>
<div data-reveal="scale">Escala suave</div>

<!-- Stagger (retraso por índice) -->
<li data-reveal style="--i: 0">…</li>
<li data-reveal style="--i: 1">…</li>
<li data-reveal style="--i: 2">…</li>
```

Respeta automáticamente `prefers-reduced-motion`.

---

## Cómo agregar una nueva sección

1. **Crear el componente** en `src/components/sections/NuevaSeccion.astro`:

   ```astro
   ---
   import { t, getLang } from '../../i18n/ui';
   import SectionHeader from '../ui/SectionHeader.astro';
   import GlassCard from '../ui/GlassCard.astro';

   const lang = getLang(Astro.currentLocale);
   const tt = t(lang);
   ---

   <section class="section" id="nueva-seccion">
     <div class="container-page">
       <SectionHeader
         eyebrow={tt.nueva.eyebrow}
         title={tt.nueva.title}
         subtitle={tt.nueva.subtitle}
       />
       <!-- contenido -->
     </div>
   </section>
   ```

2. **Añadir textos** en `src/i18n/es/common.json` y `src/i18n/en/common.json`:

   ```json
   "nueva": {
     "eyebrow": "Eyebrow",
     "title": "Título",
     "subtitle": "Subtítulo"
   }
   ```

3. **Importar y colocar** en ambas páginas (`src/pages/index.astro` y `src/pages/en/index.astro`).

4. **Enlazar desde el header** agregando una entrada en `navItems` dentro de `src/components/layout/Header.astro` y en `navLinks` dentro de `src/components/layout/Footer.astro`.

---

## Cómo agregar un nuevo idioma

Ejemplo: agregar portugués (`pt`).

1. **Crear el diccionario** en `src/i18n/pt/common.json` (copiar `es/common.json` y traducir).

2. **Registrar el idioma** en `src/i18n/ui.ts`:

   ```ts
   import ptCommon from './pt/common.json';

   export const languages = {
     es: 'Español',
     en: 'English',
     pt: 'Português', // 👈
   } as const;

   const dictionaries = {
     es: esCommon,
     en: enCommon,
     pt: ptCommon, // 👈
   };
   ```

3. **Registrar el locale** en `astro.config.mjs`:

   ```js
   i18n: {
     defaultLocale: 'es',
     locales: ['es', 'en', 'pt'], // 👈
   }
   ```

4. **Crear la página** `src/pages/pt/index.astro` (espejo de `src/pages/en/index.astro`).

5. **(Opcional)** Extender `LanguageSwitcher.astro` si se quiere mostrar más de dos idiomas — hoy alterna entre el activo y el siguiente.

> El sitemap (`@astrojs/sitemap`) añadirá automáticamente las URLs del nuevo idioma con los `hreflang` correctos.

---

## Checklist editorial

- [ ] Reemplazar el número de WhatsApp en `src/components/ui/WhatsAppButton.astro` y `src/components/sections/Contact.astro` (`WHATSAPP_NUMBER`).
- [ ] Reemplazar los 5 testimonios placeholder en `src/i18n/{es,en}/common.json → reviews.items` cuando lleguen los reales.
- [ ] Agregar fotos reales en `public/images/team/` y actualizar el componente `Reviews.astro` para usarlas en lugar de las iniciales.
- [ ] Actualizar el email de contacto en los diccionarios (`contact.alt.email`).
- [ ] Conectar el formulario de contacto a un backend real (Formspree / Resend / endpoint propio) — ver el `TODO` en `src/components/sections/Contact.astro`.
- [ ] Cuando se integre el widget embebible del chatbot, añadirlo en `BaseLayout.astro`.
- [ ] Ajustar `site` en `astro.config.mjs` al dominio final antes de hacer deploy.

---

## Deploy

Al ser un sitio 100% estático, funciona sin configuración extra en cualquier host de estáticos:

- **Vercel** → `vercel` (detecta Astro automáticamente)
- **Netlify** → build command `npm run build`, publish dir `dist`
- **Cloudflare Pages** → igual que Netlify
- **S3/CloudFront, GitHub Pages** → subir el contenido de `dist/`

---

## Licencia

© Zolvion. Todos los derechos reservados.
