# Tokens del webfolio

Fuente única de verdad para el sistema visual. Todo valor de color, tipografía, radio y espaciado sale de aquí.
Se implementa como variables CSS en `globals.css` y se mapea en la config de Tailwind. No usar valores sueltos en componentes.

Base: shadcn/ui. Estos tokens reemplazan los valores por defecto de shadcn.

---

## Color

| Token | Valor | Uso |
|---|---|---|
| `--color-strong` | `#0A0A0A` | Títulos, labels, texto de mayor jerarquía |
| `--color-body` | `#3D3D3D` | Párrafos |
| `--color-normal` | `#737373` | Captions, líneas de detalle, texto secundario |
| `--color-subtle` | `#A1A1A1` | Placeholder, disabled, bordes. Nunca texto informativo |
| `--color-whisper` | `#F5F5F5` | Fondos de sección, cards |
| `--color-white` | `#FFFFFF` | Fondo principal |
| `--color-accent` | `#486CE8` | Solo números, tags y líneas de callout |

Mapeo a shadcn:
- `--background` = white
- `--foreground` = strong
- `--muted` = whisper
- `--muted-foreground` = normal
- `--border` = `#E5E5E5` (neutro claro, solo para divisores)
- `--primary` = strong (los botones son oscuros, no azules)
- `--ring` = accent (anillo de foco)

### Reglas de uso
- El acento nunca va en texto largo, labels completos ni botones principales.
- Sin gradientes. Sin colores fuera de esta tabla.
- Modo claro únicamente en v1.

### Contraste (valores aproximados, verificar con herramienta antes de lanzar)
- Strong, Body y Normal sobre blanco: pasan AA para texto normal.
- Accent `#486CE8` sobre blanco: pasa AA por poco (cerca de 4.6:1). Úsalo en tamaño 16px o mayor y con peso SemiBold.
- Sobre Whisper `#F5F5F5`:
  - Normal `#737373` queda justo debajo de AA para texto pequeño. Sobre Whisper usar Body `#3D3D3D` para captions.
  - Accent sobre Whisper solo en texto grande (24px o más) o como elemento no textual (líneas, círculos).
- Subtle `#A1A1A1` no pasa AA. Solo para placeholder, disabled o bordes.

---

## Tipografía

Familia: **Inter** (cargada con `next/font`, variable). Cambiar aquí si se decide otro par.

```
--font-sans: "Inter", system-ui, sans-serif;
```

Escala (desktop del deck → móvil). Usar `clamp()` para escalar de forma fluida.

| Token | Desktop | Móvil | Peso | Line-height | Uso |
|---|---|---|---|---|---|
| `display` | 64px | 40px | 700 | 1.05 | Hero de la home y portada de caso |
| `h1` | 48px | 32px | 700 | 1.1 | Título de página y de sección principal |
| `h2` | 32px | 24px | 600 | 1.2 | Título de card y subsección |
| `body-lg` | 24px | 20px | 400 | 1.5 | Intro y resúmenes |
| `body` | 20px | 18px | 400 | 1.6 | Texto de lectura |
| `label` | 16px | 16px | 500 | 1.4 | Labels, captions, navegación |
| `small` | 14px | 14px | 400 | 1.4 | Anotaciones, metadatos |

Ejemplos de clamp:
```
display: clamp(2.5rem, 1.5rem + 4vw, 4rem);
h1:      clamp(2rem, 1.4rem + 2.4vw, 3rem);
h2:      clamp(1.5rem, 1.2rem + 1.2vw, 2rem);
body-lg: clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem);
body:    clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem);
```

Reglas:
- Ancho máximo de texto de lectura: 65 a 72 caracteres (`max-w-prose`).
- Sentence case en títulos y labels. Sin mayúsculas sostenidas, salvo tags pequeños.
- Un solo h1 por página.

---

## Espaciado

Base de 8px.

| Token | Valor | Uso |
|---|---|---|
| `space-1` | 8px | Elementos relacionados dentro de una card |
| `space-2` | 16px | Padding interno de componentes pequeños |
| `space-3` | 32px | Título a subtítulo |
| `space-4` | 48px | Entre bloques de contenido |
| `space-5` | 80px | Entre secciones |
| `space-6` | 128px | Entre secciones mayores en desktop (opcional) |

En móvil, reducir `space-4` a 32px y `space-5` a 56px.

---

## Layout

- Grid desktop: 5 columnas, gutter 20px, márgenes laterales de 115px a 1920px de ancho. Escalar márgenes con `clamp()` en pantallas menores.
- Grid móvil: 4 columnas, gutter 16px, márgenes de 20px.
- Ancho máximo del contenedor: 1690px (1920 menos márgenes). En pantallas mayores, centrar.
- Breakpoints: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536.
- Composición asimétrica permitida. Alinear siempre a la retícula.

---

## Forma

- **Radio único:** `4px` en todo (botones, cards, inputs, imágenes, marcos).
  - Excepción: `PhoneFrame` usa el radio propio del dispositivo.
- **Sin sombras.** La separación se logra con borde de 1px `--border` o con fondo Whisper.
- **Bordes:** 1px, color `--border`.
- **Divisores:** 1px, color `--border`.

---

## Anotaciones (componente `Annotation`)

- Línea punteada: 1.5px, color accent, `stroke-dasharray: 4 3`.
- Inicio: círculo relleno pequeño (6px) en el lado izquierdo.
- Fin: punta de flecha apuntando al elemento de UI.
- Número: accent, 20px, SemiBold (600).
- Cada número corresponde a un solo problema o decisión. Sin ambigüedad.

---

## Patrones de contenido

- **Lista numerada:** número en accent, label en Strong SemiBold, línea de detalle en Normal Regular. Sin iconos.
- **DecisionCard:** título (h2) + divisor + lista numerada. Fondo Whisper o blanco con borde.
- **BeforeAfter:** dos `PhoneFrame` lado a lado, captions en Normal `body`. En móvil, apilar o usar carrusel con scroll horizontal.
- **Scroll composite:** capturas apiladas dentro de un marco, con una franja gris fina y texto de indicador de scroll en Normal.
- **Callout:** línea vertical en accent de 2px a la izquierda, texto en Body.
- **Cierre de sección de solución:** una línea en Normal `body`, al final.
- **Motivo de arco RYM:** gris claro, opacidad baja, solo como fondo en secciones del caso RYM. Nunca detrás de texto largo sin verificar contraste.

---

## Movimiento

- Duración corta: 150 a 250ms. Easing `ease-out`.
- Un solo momento de movimiento destacado: la transición al abrir un caso.
- Hover y foco: cambio de color o subrayado, nada que desplace el layout.
- Respetar `prefers-reduced-motion`: desactivar todo movimiento no esencial.

---

## Accesibilidad

- Foco visible en todo elemento interactivo: anillo de 2px en accent con offset de 2px.
- Área táctil mínima: 44 x 44px.
- Todo texto sobre imagen necesita fondo o verificación de contraste.
- `alt` descriptivo en capturas. En imágenes decorativas, `alt=""`.

---

## Pendientes de decisión

- `TODO:` confirmar tipografía final (Inter o par nuevo).
- `TODO:` confirmar radio (4px propuesto).
- `TODO:` confirmar si se agrega Muted `#262626` como token para textos sobre fondos oscuros.
