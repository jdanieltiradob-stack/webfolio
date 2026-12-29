# Webfolio de Daniel Tirado

## Objetivo
Portafolio web para conseguir roles de UX/UI y junior product designer.
Debe demostrar pensamiento de producto, no solo UI bonita.
Se publica pronto. Prioridad: algo sólido y publicable sobre algo completo.

## Audiencia
Hiring managers y reclutadores internacionales.
Leen rápido. En menos de 30 segundos deben entender quién soy, qué hago y cuál es mi mejor trabajo.

## Idioma
- Contenido del sitio y UI: inglés.
- Conversación conmigo y comentarios de trabajo: español.

## Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- shadcn/ui como base de componentes
- MDX para contenido
- Deploy en Vercel (plan Hobby, uso personal)
- Antes de instalar o configurar una herramienta, revisa su documentación actual. Las versiones cambian rápido.

## Estructura del repo
```
/content
  about.md
  /projects
    rym.mdx
    project-01.mdx
    project-02.mdx
    project-03.mdx
/docs
  positioning.md   (para quién es el sitio y qué debe comunicar)
  tokens.md        (color, tipografía, radio, espaciado)
  sitemap.md       (páginas y contenido de cada una, v2)
/public
  cv.pdf
  /projects/<slug>/   (imágenes por proyecto)
/components
  /ui              (shadcn/ui, no editar salvo para tokens)
  /signature       (componentes propios del portafolio)
```

## Contenido
- Todo el texto vive en /content. Nada de copy hardcodeado en componentes.
- Cada caso o proyecto es un archivo MDX con frontmatter: title, slug, tier (case-study | project), status (shipped | in-progress | concept), client, type, role, year, timeline, tools, summary, cover, featured.
- Una entrada con `publish: false` o con `TODO:` en campos obligatorios no se muestra en producción hasta que yo la apruebe. El estado (`shipped`, `in-progress`, `concept`) sí se muestra en la tarjeta.
- Imágenes en /public/projects/<slug>/. Formato WebP o PNG, nombres descriptivos.
- Lee /docs/positioning.md antes de escribir o editar cualquier copy.
- Si falta contenido, deja un placeholder marcado con `TODO:`. No inventes datos, métricas, nombres, fechas ni testimonios.

## Sitemap
El detalle vive en /docs/sitemap.md. Resumen:
- `/` Home: hero, caso destacado, "How I think" (pilares numerados), contacto.
- `/work` Índice con dos niveles: **Case studies** (profundidad) y **More projects** (tarjetas ligeras con estado).
- `/work/[slug]` Página de cada caso o proyecto.
- `/about` Quién soy y cómo trabajo.
- `/contact` Email, LinkedIn, CV.

Fuera de alcance en v1: blog, dark mode, CMS, animaciones complejas, i18n, formulario de contacto.
Nunca publicar entradas con "Coming soon". Si un proyecto no está listo, no aparece.

## Sistema visual
**Provisional:** el color, la tipografía y la forma se están explorando en `../webfolio-estilo`. No los trates como definitivos hasta que yo apruebe las decisiones en su `ESTILO.md` y se pasen a `docs/tokens.md`.

No construimos un design system propio. Usamos shadcn/ui y lo personalizamos con tokens.

Reglas:
- Usa componentes de shadcn/ui como base. No crees componentes genéricos nuevos (botones, inputs, cards, modales).
- Solo construye los componentes firma en /components/signature:
  - `CaseStudyHero`
  - `DecisionCard` (título + divisor + bullets numerados)
  - `BeforeAfter` (dos teléfonos con captions)
  - `PhoneFrame` (también soporta scroll composite: capturas apiladas en un marco)
  - `Annotation` (línea punteada con número y flecha)
  - `Callout`
- Los tokens viven como variables CSS y en la config de Tailwind. Nunca uses valores sueltos de color o espaciado.

### Tokens base (detalle en /docs/tokens.md)
Color:
- Strong `#0A0A0A` títulos y labels
- Body `#3D3D3D` párrafos
- Normal `#737373` captions y líneas de detalle
- Subtle `#A1A1A1` placeholder y disabled
- Whisper `#F5F5F5` fondos
- Accent `#486CE8` solo en números, tags y líneas de callout. Nunca en texto largo ni en labels completos.

Tipografía (por defecto Inter, ver tokens.md si cambia):
- Display 64 Bold, H1 48 Bold, H2 32 SemiBold
- Body Large 24, Body 20, Label 16 Medium, Small 14
- En móvil, escalar hacia abajo con clamp(). No mantener estos tamaños en pantallas chicas.

Espaciado: 8 dentro de una card, 32 de título a subtítulo, 48 entre bloques, 80 entre secciones.
Grid: 5 columnas en desktop, gutter 20.

### Reglas de estilo
- Un solo radio en todo el sitio.
- Sin sombras, sin gradientes, sin glassmorphism, sin fondos con blur.
- Sin iconos en listas. Usar números.
- Un solo set de iconos si hace falta alguno (lucide), y poco.
- Movimiento mínimo: una transición sutil al abrir un caso. Respetar `prefers-reduced-motion`.
- Mucho espacio en blanco. Composición asimétrica con intención, apoyada en la retícula.
- Motivo de arco de RYM en gris claro, baja opacidad, solo como fondo en secciones del caso RYM.
- Nada de librerías de efectos (Magic UI, Aceternity y similares).

## Calidad
- Mobile first.
- Contraste AA como mínimo.
- Navegación por teclado y estados de foco visibles.
- `next/image` para todas las imágenes, con `alt` descriptivo y dimensiones definidas.
- HTML semántico: un solo h1 por página, jerarquía de headings correcta.
- Metadata y Open Graph por página. Favicon y página 404.
- Meta de Lighthouse: 90+ en Performance, Accessibility, Best Practices y SEO.
- Sin errores de TypeScript ni de ESLint antes de cada commit.

## Tono del copy
- Frases cortas y directas.
- Nunca usar em dashes. Usar punto, coma o dos puntos.
- Evitar: "genuinely", "honestly", "straightforward", "passionate about", "leveraging", "delve".
- Hablar de decisiones y razones: qué problema, qué decidí, por qué, qué resultó.
- Resultados con números solo si son reales y están en el contenido fuente.

## Cómo trabajar
1. Para cambios grandes, da primero un plan de 5 líneas o menos y espera mi visto bueno.
2. Cambios pequeños y commits claros (`feat:`, `fix:`, `content:`, `style:`).
3. Pregunta antes de agregar dependencias nuevas.
4. Después de cambios visuales, levanta el servidor local, toma capturas en móvil y desktop, y revisa antes de decirme que está listo.
5. Si algo del contenido o del diseño es ambiguo, pregunta. No rellenes con suposiciones.
6. No toques /content ni /docs sin que lo pida, salvo para marcar TODOs.

## Privacidad
- El repo debe ser privado hasta que yo diga lo contrario.
- No subir material confidencial de clientes, datos de pacientes ni información personal de terceros.
- Antes de publicar un proyecto con cliente real, confirmar conmigo que tengo permiso.

## Deploy
- El repo está conectado a Vercel. Cada push a `main` despliega a producción.
- Trabajar en ramas para todos los cambios. Vercel genera preview por rama.
- Variables de entorno: ninguna por ahora. Si hace falta alguna, avisar antes.
- Dominio propio pendiente. Mientras tanto se usa la URL de Vercel.

## Plan
El orden de trabajo y los pendientes están en `plan.md`.

Al empezar cada sesión, lee este archivo, `plan.md` y los de /docs. Al terminar, dime qué quedó hecho y qué sigue.

## Control de versiones compartido por Codex y Claude Code

- Antes de editar, consulta el estado, los últimos commits y las ramas remotas con git fetch origin. Si encuentras trabajo ajeno sin guardar, pregunta a Daniel antes de tocarlo.
- Para cada tarea nueva parte de origin/main actualizado. Crea una rama codex/tema o claude/tema. Si Daniel pide continuar una revisión abierta, usa su rama actualizada. Coordina el relevo y usa carpetas de trabajo independientes para tareas simultáneas.
- Guarda y sube cada avance coherente automáticamente, sin pedirle a Daniel que lo haga. Revisa el diff y los archivos nuevos, excluye credenciales y material ajeno, ejecuta las comprobaciones del proyecto y prepara solo los archivos de la tarea. Haz un commit descriptivo y usa git push -u origin HEAD desde la rama de trabajo. Verifica que la versión remota coincida. Si falla, informa qué falta respaldar.
- Cuando esté listo para revisión, abre o actualiza una única solicitud de integración (PR) hacia main. Incluye cambios, pruebas, pendientes y vistas cuando corresponda. Entrega a Daniel el enlace. Si hay nuevos cambios, pide revisar la versión actualizada.
- Solo Daniel integra a main mediante Merge en GitHub. Los asistentes nunca hacen commits o envíos directos a main, integran PR, activan auto-merge, fuerzan envíos ni omiten las protecciones locales. La aprobación de una idea de diseño es independiente de la integración.
- Después de la integración, actualiza main local con git pull --ff-only desde main con la carpeta limpia. Conserva las ramas hasta que Daniel indique su eliminación.

### Cuándo guardar un punto de recuperación

- Antes de aplicar una decisión arriesgada, guarda el estado actual y verifica su respaldo en GitHub. Si ya está respaldado, identifica el commit al que se puede volver. Si falla el respaldo, detente antes de asumir el riesgo.
- Después de cada cambio importante, comprueba el resultado y guarda un commit separado que explique qué cambió y por qué. No acumules decisiones independientes hasta el cierre.
- Cuando Daniel indique que va a descansar, pausar o terminar, guarda el avance de la tarea aunque esté incompleto. Identifica los borradores como trabajo en curso y anota en el mensaje del commit qué falta y cómo retomar. No hagas commits vacíos.
- En los tres casos, usa la rama de trabajo, revisa los archivos, excluye material sensible o ajeno, sube el avance y verifica que GitHub tenga el mismo commit. Al cerrar, informa la rama, el último commit, cualquier pendiente sin respaldar y el siguiente paso. Solo Daniel integra a main.
