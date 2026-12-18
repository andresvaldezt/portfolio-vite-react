# Minimal redesign of portfolio styles
Branch: style/minimal-redesign (from main). Scope: styles/layout only; no content, routing or SEO changes.

## Specs
- S1: "un aspecto más alineado a estándares de diseño web moderno y diseño de portafolios web"
- S2: "no quiero algo muy cargado prefiero algo minimalista"
- S3: Keep existing dark/light theme toggle working (existing behavior, not to regress).
- S4: Build (`npm run build`) and lint (`npm run lint`) stay green; responsive on mobile.

- S5: "agregamos un poco más de color para acentuar títulos, podemos usar colores con degradados" / skills "en cards parecido a como estaba antes"
- S6: "De las dos opciones ... la segunda" (extend gradient to more elements)
- S7: "que el "Available for work" esté en una pildora y que el punto verde tenga una suave animación de parpadeo ... que llame un poco más la atención"; then "una combinación de la 1 y 2" (glow + gradient border)
- S8: "agregar una animación de despliegue para el menú en su versión mobile"
- S9: "mi nombre en la barra de navegación sea un poco más llamativo" / "una combinación de las 4"

## Tasks
- T1 (S1,S2) Design tokens: palette, type scale, spacing, single accent; replace amber/purple + gray-600 cards in index.css @theme — route: inline — e707e69
- T2 (S1,S2) Typography: load Inter properly (font-face currently unused, body is system-ui), heading/body scale — inline — e707e69
- T3 (S1,S2) Header: lighter, transparent/blurred sticky nav, simpler logo and links, theme button without glow shadows — inline — e707e69
- T4 (S1,S2) Hero: remove orbiting emojis/tech tags, keep name, role, short text, 2 CTAs; fix fixed-height layout — inline — e707e69
- T5 (S1,S2) About: flatten section, drop heavy card shadow, calm contact info block — inline — e707e69
- T6 (S1,S2) Experience: JobCard as timeline/hairline-divided list instead of shadowed cards — inline — e707e69
- T7 (S1,S2) Skills: neutral chips, drop colored category headers — inline — e707e69 (superseded by T10: cards per L3)
- T8 (S1,S2) Footer and 404: align with new tokens, reduce noise — inline — e707e69
- T9 (S3,S4) Light/dark QA, mobile check, build + lint, a11y contrast, reduced-motion — inline — e707e69
- T10 (S5) Gradient accent on section titles, hero role word; Skills as cards with gradient top line — inline — 3d592b8
- T11 (S6) Gradient on primary button and job titles (--on-accent for button text) — inline — 7048e8a
- T12 (S7) Availability badge as pill, pulsing dot, gradient border + breathing glow — inline — 489ec17, 90b8bde
- T13 (S8) Animated mobile menu (grid-rows expand, staggered links, inert when closed) — inline — e228524
- T14 (S9) Navbar brand: AV monogram, gradient bold name, hover slide effect — inline — 73714ec

## Log
- L1: "Ahora crea otra rama desde main en donde vamos a trabajar en nuevos estilos quisiera que me ayudes a hacer un update de los estilos de la página para lograr un aspecto más alineado a estándares de diseño web moderno y diseño de portafolios web, no quiero algo muy cargado prefiero algo minimalista. Podemos comenzar a trabajar en esta tarea creando una lista de todos con lo que necesitamos hacer ya que considero que esta tarea es un poco más compleja para obtener un buen resultado."
- L2: Decisions (T0): "Monocromo + un acento sutil"; "Dark por defecto, con toggle"; "Solo texto, tipografía grande" (hero).
- L3: "agregamos un poco más de color para acentuar títulos, podemos usar colores con degradados ... vamos probando y la parte de las skills me gustaría que estuviera en cards parecido a como estaba antes"
- L4: "De las dos opciones opciones que mencionas problemos la segunda"
- L5: "No te preocupes de ver/revisar los cambios renderizados yo lo estoy haciendo con npm run dev. Me gustaría que el "Available for work" esté en una pildora y que el punto verde tenga una suave animación de parpadeo, también puedes proponer opciones para este cambio, quisiera que llame un poco más la atención este elemento."
- L6: "Puedes probar una combinación de la 1 y 2?"
- L7: "Puedes agregar una animación de despliegue para el menú en su versión mobile?"
- L8: "En el tema light la pildora de "Available for work" tiene un background verde, quiero que sea blanco, cómo lo cambio manualmente?" (user applies manually; no commit from me)
- L9: "Me gustaría que mi nombre en la barra de navegación sea un poco más llamativo" / "Aplica una combinación de las 4"
- L10: "Me gusta, vamos a hacer el push y el PR."
- Slice boundary: branch is ~754 authored lines in 8 commits (past ~400). Delivered as a single PR per user's "push y el PR"; commits are separable by task (T1-T9 base redesign e707e69, T10-T14 refinements).
