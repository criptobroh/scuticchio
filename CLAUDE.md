# Scuticchio Website - Proyecto

## Resumen
Website premium para Scuticchio, empresa de entretenimiento audiovisual en Buenos Aires con más de 30 años de experiencia.

**Repo:** https://github.com/criptobroh/scuticchio
**Dominio destino:** scuticchio.nocoda.ai

## Stack Tecnológico
- Next.js 14.2 (App Router)
- TypeScript
- Tailwind CSS 3.4
- Framer Motion (animaciones)
- Lucide React (iconos)

## Estructura de Landings (5 páginas)

| Ruta | Landing | Theme | Acento |
|------|---------|-------|--------|
| `/` | Portal | Dark | Purple glow |
| `/dj` | Tito & Delfina DJ | Dark | Cyan/Magenta |
| `/in-concert` | In Concert | Lime header | Lime (#D4E157) |
| `/convention` | Convention Support | Light corporativo | Blue/Orange |
| `/streaming` | Live Streaming | Dark premium | Magenta |

## Estructura de Carpetas
```
scuticchio-website/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Portal
│   │   ├── dj/page.tsx
│   │   ├── in-concert/page.tsx
│   │   ├── convention/page.tsx
│   │   ├── streaming/page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── animations/       # FadeInWhenVisible, StaggerContainer, CountUp
│   │   ├── forms/            # ContactForm
│   │   ├── icons/            # SocialIcons (Facebook, Instagram)
│   │   ├── layout/           # Header, Footer
│   │   └── ui/               # Button, Input, Card, Container, Badge, Section
│   └── lib/
│       ├── animations.ts     # Variantes Framer Motion
│       └── utils.ts          # cn() helper
├── tailwind.config.ts        # Design tokens
└── next.config.mjs           # Config con Unsplash images
```

## Design Tokens (Colores)
```
Surface: primary=#0A0A0A, card=#141414, inverse=#FFFFFF
Foreground: primary=#FFFFFF, muted=#71717A
Acentos: cyan=#22D3EE, magenta=#EC4899, lime=#D4E157, blue=#3B82F6, orange=#F97316, red=#DC2626, purple=#A855F7
```

## Tipografía
- **Anton** → Headlines (h1, h2, hero)
- **Inter** → Body text
- **Geist Mono** → Captions técnicos

## Componentes de Animación
- `FadeInWhenVisible` - Fade con variantes (fadeUp, fadeIn, scaleIn, slideLeft, slideRight)
- `StaggerContainer` + `StaggerItem` - Animación escalonada para listas/grids
- `CountUp` - Contador animado para stats
- Prop `animateOnMount={true}` para contenido above-the-fold

## Contacto Scuticchio
- Dirección: Crámer 1562, C1426AOH Buenos Aires
- Teléfono: +54 (11) 4554-5630
- Email: info@scuticchio.com.ar

## Comandos
```bash
cd scuticchio-website
npm run dev      # Desarrollo en localhost:3000
npm run build    # Build producción
npm run start    # Servidor producción
```

## Notas Técnicas
- Las imágenes externas de Unsplash están configuradas en `next.config.mjs`
- Los iconos de Facebook/Instagram son custom en `SocialIcons.tsx` (no están en lucide-react)
- El cliente tiene fotos reales para integrar (pendiente)

## Decisiones de Diseño
- Landing Streaming: rediseñada de rojo sólido a dark premium (rojo solo como acento)
- Todas las landings son responsive (mobile-first)
- Animaciones respetan `prefers-reduced-motion`
