# Minimal redesign of portfolio styles
Branch: style/minimal-redesign (from main). Scope: styles/layout only; no content, routing or SEO changes.

## Specs
- S1: "un aspecto más alineado a estándares de diseño web moderno y diseño de portafolios web"
- S2: "no quiero algo muy cargado prefiero algo minimalista"
- S3: Keep existing dark/light theme toggle working (existing behavior, not to regress).
- S4: Build (`npm run build`) and lint (`npm run lint`) stay green; responsive on mobile.

## Tasks
- T1 (S1,S2) Design tokens: palette, type scale, spacing, single accent; replace amber/purple + gray-600 cards in index.css @theme — route: inline — commit: pending
- T2 (S1,S2) Typography: load Inter properly (font-face currently unused, body is system-ui), heading/body scale — inline — e707e69
- T3 (S1,S2) Header: lighter, transparent/blurred sticky nav, simpler logo and links, theme button without glow shadows — inline — e707e69
- T4 (S1,S2) Hero: remove orbiting emojis/tech tags, keep name, role, short text, 2 CTAs; fix fixed-height layout — inline — e707e69
- T5 (S1,S2) About: flatten section, drop heavy card shadow, calm contact info block — inline — e707e69
- T6 (S1,S2) Experience: JobCard as timeline/hairline-divided list instead of shadowed cards — inline — e707e69
- T7 (S1,S2) Skills: neutral chips, drop colored category headers — inline — e707e69
- T8 (S1,S2) Footer and 404: align with new tokens, reduce noise — inline — e707e69
- T9 (S3,S4) Light/dark QA, mobile check, build + lint, a11y contrast, reduced-motion — inline — e707e69

## Log
- L1: "Ahora crea otra rama desde main en donde vamos a trabajar en nuevos estilos quisiera que me ayudes a hacer un update de los estilos de la página para lograr un aspecto más alineado a estándares de diseño web moderno y diseño de portafolios web, no quiero algo muy cargado prefiero algo minimalista. Podemos comenzar a trabajar en esta tarea creando una lista de todos con lo que necesitamos hacer ya que considero que esta tarea es un poco más compleja para obtener un buen resultado."
- L2: Decisions (T0): "Monocromo + un acento sutil"; "Dark por defecto, con toggle"; "Solo texto, tipografía grande" (hero).
- L3: "agregamos un poco más de color para acentuar títulos, podemos usar colores con degradados ... vamos probando y la parte de las skills me gustaría que estuviera en cards parecido a como estaba antes"
