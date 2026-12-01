# F6 — Accesibilidad: estática limpia, dinámica con un defecto real

Fecha: 2026-12-01. Verificado en Chrome headless real, no por inspección del HTML.

## 1. Lo estático: 127 páginas, 0 incidencias

`node scripts/check-a11y.mjs` sobre el sitio regenerado:

```
Páginas: 127 · incidencias: 0
```

Comprueba `lang`, un único `h1`, jerarquía de encabezados sin saltos, `alt` en imágenes y el resto de reglas del script. Limpio.

## 2. Teclado y árbol de accesibilidad: correcto

`node scripts/check-a11y.mjs --browser --limit=4` con el sitio servido en `localhost:4178`:

| Página | Landmarks | h1 | Primer foco | `:focus-visible` | Veredicto |
|---|---|---|---|---|---|
| Lección (media aritmética) | banner, main, contentinfo, navigation | 1 | «Saltar al contenido» | 14/14 | **ok** |
| Módulo descriptiva | idem | 1 | «Saltar al contenido» | 14/14 | **ok** |
| Repaso | idem | 1 | «Saltar al contenido» | 6/6 | **ok** |
| Proyecto | idem | 1 | «Saltar al contenido» | 14/14 | **ok** |

El enlace de salto es el primer elemento enfocable y todos los focos del recorrido muestran indicador visible. Eso es lo que promete la auditoría anterior y se cumple.

**Nota de método:** la primera ejecución dio «revisar» en las cuatro páginas con un foco llamado «Comprobar el proxy y el cortafuegos». No era el sitio: era Chrome mostrando su página de error porque el servidor no estaba levantado (`scripts/serve-site.mjs` usa 4173 por defecto y el auditor apunta a 4178). El fallo se reportaba como defecto de accesibilidad del proyecto.

## 3. El defecto: los controles del quiz no tienen nombre accesible

El HTML estático no contiene el quiz: lo crea `assets/js/quiz.js` en el cliente. Por eso `check-a11y` no lo ve y por eso hace falta un navegador.

Medido en la página de la lección de la media aritmética, con la página ya renderizada:

```
controles en la página: 28
sin nombre accesible:    6
  input[type=text] placeholder="tu respuesta"        x3  (ítems numeric)
  input[type=text] placeholder="Escribe la respuesta" x3  (ítems short)
```

El `placeholder` **no es** un nombre accesible: desaparece al escribir y los lectores de pantalla lo tratan como descripción, no como etiqueta. WCAG 2.2 exige nombre en 4.1.2 y etiqueta en 3.3.2.

Los `radio` de los `mcq` sí están bien: el contenedor es `role="radiogroup"` con `aria-labelledby` apuntando al enunciado, y cada opción va dentro de su `<label>`. El defecto estaba solo en los campos de texto.

### F6-001 — B2. Seis controles sin nombre en el núcleo interactivo del curso — **corregido**

`quiz.js` ya generaba un `id` por enunciado (`prompt-${q.id}`) y lo usaba para el `radiogroup`. Faltaba aplicarlo a los tres tipos de campo:

```js
const inp = el("input", { type: "text", placeholder: …, "aria-labelledby": promptId });
```

Aplicado a `numeric`, `short` y `order`. Verificado tras regenerar: **28 controles, 0 sin nombre**.

### F6-002 — B3. El auditor del proyecto no puede ver el contenido dinámico

`check-a11y.mjs` recorre HTML en disco y luego abre cuatro URLs fijas. No ejecuta los módulos de la página salvo lo que hace el navegador al cargarlas, y su veredicto se limita a landmarks, `h1` y foco. Por eso daba **0 incidencias con 6 controles sin nombre en producción**.

**Recomendación:** añadir al auditor una comprobación de nombre accesible sobre todos los `input/select/button` de la página ya renderizada, no solo del HTML. Es la misma llamada que usa `audit/work/check-quiz-a11y.mjs`.

## 4. Lo que no comprobé

- **Contraste en tema claro y oscuro.** La auditoría anterior afirma AA en ambos; no lo medí con `prefers-color-scheme` alternado.
- **Lector de pantalla real** (NVDA, VoiceOver). Ya estaba declarado como pendiente en la auditoría previa y sigue estándolo: es la única forma de validar la experiencia, no solo el árbol.
- **Zoom al 200 %** y reflow a 320 px más allá de lo que mide `check-ux.mjs`.

## Límites

Los números de esta sección salen de tres ejecuciones: el script del proyecto sobre 127 páginas, su modo `--browser` sobre 4 URLs y una comprobación propia de nombres accesibles sobre una lección con 28 controles. No se auditaron las 127 páginas en navegador.
