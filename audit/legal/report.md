# F7 — Licencias, privacidad y anclaje colombiano

Fecha: 2026-12-01.

## 1. Privacidad: conforme

| Comprobación | Resultado |
|---|---|
| Datos personales recogidos en `localStorage` | **Ninguno**: xp, chips, racha, insignias, SRS, lecciones completadas, diplomas, historial de respuestas y errores |
| Nombre o correo del usuario | No se pide en ningún flujo, tampoco en el diploma (se genera con estadísticas de progreso) |
| Cookies propias | 0 |
| Peticiones a terceros al cargar | 0. Google Translate solo se carga al pulsar «Traducir» (`assets/js/translate.js:1`) |
| Servidor | No existe: todo es estático |

Bajo la Ley 1581 de 2012 no hay tratamiento de datos personales por parte del sitio: no se recolecta, no se transmite y no se conserva nada fuera del navegador del usuario. La afirmación del README («privado por diseño») se sostiene.

## 2. Licencias: correctas, con un hueco menor

- **Código:** MIT (`LICENSE`, 2026). Correcto.
- **Palmer Penguins:** atribución completa en `es/datos/index.html:126` — autores, año, CC0, fecha de descarga. Ejemplar.
- **Cuatro CSV simulados:** la página lo declara sin ambigüedad en la cabecera («Cuatro conjuntos simulados […] y uno real, con su fuente y su licencia») y lo repite en la línea 183. **No hay falsa atribución**: INE, Eurostat y Banco Mundial aparecen como un directorio de fuentes recomendadas para el proyecto final, no como origen de estos archivos.

### F7-002 — B3. Los cuatro CSV simulados no declaran licencia propia

Están cubiertos por el MIT del repositorio, pero un lector que quiera reutilizar solo los datos no lo sabe. La página explica que son simulados y calla la licencia. Una línea («los cuatro CSV simulados se publican con la misma licencia MIT del repositorio») lo resuelve.

## 3. El hueco de fondo: cero contexto colombiano

### F7-001 — B2. El curso está anclado en España

| Marcador | Medición |
|---|---|
| Menciones de euro | **318** en 43 lecciones |
| Menciones de «Colombia» | **0** en 115 lecciones |
| Menciones de «DANE» | **0** |
| Menciones de peso colombiano o COP | 0 (los 116 aciertos de «peso» son peso corporal y medias ponderadas) |

Los ejemplos usan sueldos en euros, notas sobre 10, notas de corte de 5,0 / 7,5 / 11,2 (escala española sobre 14), el INE y el sistema universitario español. Nada del sistema colombiano: ni DANE, ni ICFES, ni COP, ni estratos, ni Saber 11.

Contra el criterio con el que se encargó esta auditoría —«estándares colombianos de educación»— es el hueco más grande que queda. La cobertura curricular DBA e ICFES está mapeada y es buena (F1); el **contexto** de los ejemplos no lo es. Un alumno colombiano entiende la estadística y no reconoce su país en ningún dato.

La corrección no es traducir moneda: es sustituir una parte de los 43 ejemplos monetarios por casos con COP, y añadir un conjunto real del DANE. Es trabajo editorial, no un script.

## 4. Lo que no comprobé

- Términos de la API de Google Translate más allá de la carga bajo demanda.
- Que el contenido de Palmer Penguins coincida fila a fila con el original: se verificó la atribución, no los 344 registros.
- Legislación colombiana sobre publicidad de cursos gratuitos con certificado: fuera del alcance técnico.

## Límites

Esta sección verifica cumplimiento técnico (qué se guarda, qué se pide a terceros, qué licencia se declara). No es asesoría jurídica.
