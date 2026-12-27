# Plan del webfolio

## Cómo usar esta carpeta

Esta carpeta es el contexto del proyecto para Claude Code. No es la app todavía. Claude Code crea la app dentro de ella.

## Contenido

```
webfolio/
├── AGENTS.md                 Reglas y contexto del proyecto (Claude y Codex)
├── CLAUDE.md                 Importa AGENTS.md
├── plan.md                   Este archivo
├── docs/
│   ├── positioning.md        Mensaje, pilares, reglas de honestidad, voz
│   ├── tokens.md             Color, tipografía, espaciado, forma, accesibilidad
│   └── sitemap.md            Páginas y contenido (v2)
├── content/
│   ├── home.md
│   ├── about.md
│   └── projects/             rym.mdx, project-01.mdx, project-02.mdx, project-03.mdx (con TODO)
└── public/projects/          Una carpeta de imágenes por proyecto
```

## Antes de abrir Claude Code

1. Crea un repo privado en GitHub y sube esta carpeta.
2. Pon tu CV en `public/cv.pdf`.
3. Exporta de Figma las imágenes de RYM a 2x (WebP o PNG) a `public/projects/rym/`, con nombres claros como `03-problem-before.webp`.
4. Abre la carpeta con Claude Code.

## Prompt para la sesión 1 (esqueleto y deploy)

```
Lee AGENTS.md y todos los archivos de /docs. Revisa también /content.

Hoy solo quiero el esqueleto y el deploy:
1. Crea un proyecto Next.js con TypeScript, Tailwind y shadcn/ui EN ESTA CARPETA.
   Si create-next-app no permite una carpeta con archivos, créalo en una carpeta temporal
   y mueve el resultado aquí. No sobrescribas AGENTS.md, CLAUDE.md, plan.md, /docs, /content ni /public.
2. Configura MDX para leer /content.
3. Aplica los tokens de /docs/tokens.md como variables CSS y mapea shadcn a ellos.
4. Carga Inter con next/font.
5. Crea un layout con header (Work, About, Contact), footer y una home placeholder.
6. Prepara el repo para conectarlo a Vercel.

Antes de escribir código, dame un plan de 5 líneas.
No crees componentes de UI propios todavía.
Revisa la documentación actual de cada herramienta antes de instalar.
```

## Después del primer deploy

- Sesión 2: componentes firma (`PhoneFrame`, `BeforeAfter`, `DecisionCard`, `Annotation`, `Callout`).
- Sesión 3: caso RYM desde `content/projects/rym.mdx`.
- Sesión 4: `/work`, Home, About y Contact.
- Sesión 5: pulido, Lighthouse, Open Graph y dominio.

Cada sesión empieza con: "Lee AGENTS.md, plan.md y /docs. Hoy trabajamos en [X]. Dame un plan corto primero."

## Pendientes tuyos (aparecen como TODO en los archivos)

- Frase del hero.
- Estado y permisos de Proyecto 01, Proyecto 02 y Proyecto 03.
- Texto final del caso RYM.
- Foto, correo y enlaces para About y Contact.
- Tipografía final (Inter por defecto) y dominio.

## Orden de trabajo previsto
1. Esqueleto, tokens, layout y primer deploy.
2. Componentes firma probados con datos de RYM.
3. Caso RYM completo desde /content/projects/rym.mdx.
4. Home, About y Contact.
5. Pulido: Lighthouse, accesibilidad, Open Graph, dominio.
