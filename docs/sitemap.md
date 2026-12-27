# Sitemap del webfolio (v2)

Lee /docs/positioning.md y /docs/tokens.md antes de construir cualquier página.
Basado en el análisis de referentes (Anton Sten, Rachel How, Nicole Roberts, Chelsea Watson) y en los proyectos reales de Daniel.
Todo lo marcado `TODO:` depende de Daniel. No rellenar con suposiciones.

---

## Mapa

```
/                 Home
/work             Índice de trabajo (dos niveles)
/work/[slug]      Caso o proyecto
/about            About
/contact          Contacto
/404
```

Nav (header): Work, About, Contact. Enlace al CV en el footer y en la home.
Footer: email, LinkedIn, CV (PDF), año.

---

## `/` Home

Objetivo: en 30 segundos, entender quién es Daniel, cómo piensa y cuál es su mejor trabajo.

1. **Hero**
   - Frase de posicionamiento (h1, `display`). `TODO:` Daniel elige entre las opciones de positioning.md.
   - Una línea: rol, ciudad, disponibilidad. `TODO:` confirmar disponibilidad.
   - CTA primario: "View case study". Secundario: "Download CV".
2. **Caso destacado: RYM**
   - Imagen fuerte, título, una línea del problema, tags (Mobile, Redesign, Concept), año.
   - 2 o 3 decisiones clave en lista numerada.
3. **How I think**
   - Tres pilares de positioning.md, numerados (número en acento, label en Strong, detalle en Normal).
   - Cada pilar enlaza a su prueba dentro de un caso.
4. **Contacto**
   - Frase corta, email, LinkedIn.

No incluir: barras de skills, logos de herramientas, testimonios inventados, "scroll down".

---

## `/work` Índice

Un solo h1: "Work". Las tarjetas usan h2.

**Nivel 1: Case studies**
- Casos con profundidad: problema, decisiones, aprendizajes.
- Hoy: RYM. Se agrega otro solo si tiene material real.
- Tarjeta grande: imagen, título, una línea de problema, 2 o 3 tags (tipo, plataforma), año, enlace.

**Nivel 2: More projects**
- Proyectos con menos profundidad: Proyecto 01, Proyecto 02, Proyecto 03.
- Tarjeta ligera: título, una línea, tags (tipo), estado, año.
- Cada uno puede tener una página corta: contexto, qué hice, resultado.

Reglas:
- Orden por relevancia, no por fecha.
- Estado visible en cada tarjeta: `Shipped`, `In progress` o `Concept`.
- Si un proyecto no está listo o no se puede mostrar, no aparece. Sin "Coming soon".
- Campos de la tarjeta: título, una línea, tags, año, estado. Cliente, rol y alcance completos van dentro de la página.

---

## `/work/[slug]` Caso de estudio

Aplica a RYM. Una historia de decisiones, no un diario de tareas.
Aclarar al inicio: caso conceptual, auto-iniciado.

Estructura base (fusionar secciones del deck para acortar la lectura):

1. **Hero del caso:** título, resumen en una línea, rol, año, duración, herramientas, portada.
2. **Overview:** qué es, qué hice, qué se logró a nivel de diseño.
3. **Problem:** diagnóstico con capturas anotadas (`Annotation`).
4. **Research and insights:** qué se analizó, hallazgos ligados a problemas.
5. **Design goals:** metas y restricciones, dos columnas.
6. **Structure:** wireframes e IA, solo lo que sustenta una decisión.
7. **Design direction:** pilares de diseño.
8. **Solutions:** tres bloques con `BeforeAfter` (Home discovery, Music discovery, Writing reviews).
9. **Learnings:** qué aprendí y qué cambiaría.
10. **Next:** enlace a Contact y CV.

`TODO:` Daniel confirma qué secciones del deck se fusionan o se recortan.

Reglas:
- Cada sección abre con la conclusión y luego la evidencia.
- Decisiones clave en `DecisionCard`.
- Sin métricas de negocio inventadas. Usar hechos de diseño verificables.
- Acento azul solo en números, tags y líneas.
- Arco RYM como fondo solo en secciones con poco texto.

## `/work/[slug]` Proyecto ligero

Para Proyecto 01, Proyecto 02 y Proyecto 03. Una página corta:
1. Título, tags, estado, año, cliente, mi rol.
2. Contexto en 2 o 3 frases.
3. Qué hice, con 3 a 5 imágenes y una decisión destacada.
4. Resultado, solo si es real.

Estado de cada uno:
- `TODO:` Proyecto 03: qué es, estado, qué se puede mostrar.
- `TODO:` Proyecto 01: estado real (posible proyecto o entregado) y permiso.
- `TODO:` Proyecto 02: estado real (en construcción) y permiso. Cliente médico: no mostrar datos de pacientes ni información personal.

---

## `/about`

1. Quién soy, en 3 o 4 frases, con evidencia y sin adjetivos vacíos.
2. Cómo trabajo: los tres pilares con un ejemplo cada uno.
3. Trayectoria breve: arquitectura, video y gráfico como base del criterio visual, y la transición a UX/UI. Mención corta.
4. Herramientas: Figma y las de IA que realmente se usen.
5. Nota personal corta.
6. CV descargable.

Foto: `TODO:` Daniel provee.

## `/contact`

Frase corta, email (`mailto:`), LinkedIn, CV, zona horaria y disponibilidad.
Sin formulario en v1.
`TODO:` confirmar correo y enlaces finales.

---

## Metadata por página

| Ruta | Title | Description |
|---|---|---|
| `/` | Daniel Tirado, UX/UI Designer | `TODO:` una línea de posicionamiento |
| `/work` | Work, Daniel Tirado | `TODO` |
| `/work/rym` | RYM mobile redesign, Daniel Tirado | Resumen del caso en una línea |
| `/about` | About, Daniel Tirado | `TODO` |
| `/contact` | Contact, Daniel Tirado | `TODO` |

Open Graph: imagen 1200 x 630 por página. Favicon: monograma. `sitemap.xml` y `robots.txt` generados por Next.js.

---

## Fuera de alcance en v1

Blog, dark mode, CMS, internacionalización, formulario, animaciones complejas, buscador, analítica con cookies.

## Orden de construcción

1. Layout, header, footer y 404.
2. Componentes firma con datos de RYM.
3. `/work/rym`.
4. `/work` índice.
5. Home.
6. Proyectos ligeros, About y Contact.
7. Metadata, Open Graph, Lighthouse y dominio.
