# Design System — Paisano Web

## Product Context
- **What this is:** Portafolio profesional + blog con panel de admin propio.
- **Who it's for:** Clientes potenciales evaluando si contratar al autor.
- **Space/industry:** Diseño y desarrollo freelance.
- **Project type:** Marketing/editorial (brand register) — el sitio público
  es el producto; el admin debe sentirse parte del mismo producto.

## Aesthetic Direction
- **Direction:** Fanzine de arte / revista de imprenta contemporánea.
  Hereda la calma y el ritmo editorial de la dirección Aristide-Benoist
  (lista numerada, scroll fluido) pero con paleta y textura de tinta
  impresa en vez de pantalla pura.
- **Decoration level:** intentional — marcas de imprenta (registro, chips
  de color con código Pantone) como detalle deliberado, no decoración
  genérica. Sin filtros de ruido/grano falso (feTurbulence): ese patrón
  está marcado como cliché de IA. La sensación de "papel" viene del color
  cálido + tipografía, no de una textura simulada.
- **Reference:** aristidebenoist.com (estructura: lista numerada con
  metadata en columnas, reveal en scroll).

## Color

**Aprobado — papel/tinta/imprenta, sin neones ni degradados:**

| Token | Hex | Uso |
|---|---|---|
| `--paper` | `#F4F1EA` | Fondo base (papel hueso crudo) |
| `--ink` | `#0F1011` | Texto principal (tinta negra densa) |
| `--accent-orange` | `#FF663F` | Pantone 811 C — acento gráfico pesado |
| `--accent-blue` | `#0066FF` | Azul ácido de imprenta / Klein — acento gráfico |

**Reglas de contraste verificadas (WCAG AA, cálculo real, no estimado):**

| Combinación | Ratio | Veredicto |
|---|---|---|
| Tinta sobre papel | 16.9:1 | ✅ Pasa para cualquier texto |
| Naranja sobre papel | 2.6:1 | ❌ NUNCA como texto pequeño/normal sobre papel |
| Azul sobre papel | 4.3:1 | ⚠️ Pasa solo para texto grande/bold (≥18px o ≥14px bold), NO para texto normal |
| Naranja sobre tinta | 6.6:1 | ✅ Pasa para cualquier texto |
| Azul sobre tinta | 3.9:1 | ⚠️ Pasa solo para texto grande/bold sobre fondo oscuro |

**Regla de aplicación:** naranja y azul son colores **gráficos** (fondos
detrás de texto en tinta, bordes gruesos, chips/swatches, subrayados,
íconos, botones con texto en tinta o papel encima) o para **titulares
grandes/bold**. Nunca como color de texto de cuerpo o de etiquetas chicas
sobre el papel — eso rompería la regla WCAG AA innegociable de PRODUCT.md.

- **Approach:** committed (un color de marca con peso real, no solo un
  accent del 10%) — el naranja y el azul cargan los bloques gráficos
  (chips Pantone, separadores, botones) con peso visual real.
- **Dark mode:** no aplica por ahora — el papel/tinta es la identidad,
  no hay modo oscuro alternativo en esta fase.

## Typography

- **Display/Hero:** Fraunces (italic, peso 300-500) — hereda la calma
  editorial de la dirección aprobada.
- **Body:** Hanken Grotesk — limpio, no compite con el display. (General
  Sans no está disponible en Google Fonts; Hanken Grotesk es el
  equivalente más cercano que Next.js puede auto-hostear sin depender de
  un CDN externo.)
- **UI/Labels/marcas editoriales:** Geist Mono, mayúsculas, tracking
  amplio (0.08-0.18em) — simula las marcas técnicas de imprenta
  (código Pantone, número de plancha, fecha).
- **Scale:** hero clamp(48px, 7vw, 96px) ≤ 96px (techo de display);
  letter-spacing en hero ≥ -0.02em (nunca más apretado).
- **Loading:** Google Fonts vía `next/font/google`.

## Spacing
- **Base unit:** 8px.
- **Density:** espaciosa — el ritmo editorial necesita aire.
- **Scale:** 2xs(4) xs(8) sm(16) md(24) lg(32) xl(48) 2xl(64) 3xl(96)

## Layout
- **Approach:** creative-editorial — lista numerada (no grid de cards),
  metadata en columnas tipo ficha técnica de imprenta.
- **Max content width:** 1200px contenedor general, texto de cuerpo
  ≤75ch.
- **Border radius:** mínimo — 2-4px en imágenes/frames, nunca pill
  excepto en pequeños chips de color.
- **Marcas editoriales:** chip de color con código Pantone visible
  (ej. "PMS 811 C"), pequeñas marcas de registro (círculo + cruz) como
  detalle gráfico recurrente — referencian imprenta real, no decoración
  inventada.

## Motion
- **Approach:** intentional — fade + translateY al entrar en viewport
  (IntersectionObserver), nunca instantáneo ni ausente.
- **Easing:** entrada `cubic-bezier(0.23, 1, 0.32, 1)` (ease-out fuerte).
- **Duration:** reveals de contenido 600-900ms (registro editorial, no
  UI rápida); botones/hover 150-200ms.
- **Reducción de movimiento:** `prefers-reduced-motion: reduce` ELIMINA
  el movimiento (translateY) pero conserva el fade de opacidad — no es
  opcional, está en PRODUCT.md como requisito innegociable.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-06-24 | Paleta papel/tinta/naranja/azul aprobada | Tras descartar minimalismo negro radical, gráfico-bold tipo Dumbar, y una primera paleta naranja+amarillo que leía como bandera alemana |
| 2026-06-24 | Naranja y azul restringidos a uso gráfico, nunca texto chico sobre papel | Verificación real de contraste WCAG: 2.6:1 y 4.3:1 respectivamente, ambos bajo el umbral de 4.5:1 para texto normal |
| 2026-06-24 | Sin textura de grano/ruido algorítmico | `feTurbulence` para "paper grain" está marcado como patrón de IA detectable; la sensación de papel viene del color, no de un filtro simulado |
