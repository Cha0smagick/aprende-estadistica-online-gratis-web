# Avisos de terceros

Jackpot Estadístico (titular: Alejandro Quintero Ruiz) distribuye o enlaza los siguientes componentes de terceros:

| Componente | Uso | Licencia | Dónde |
|---|---|---|---|
| KaTeX 0.16.9 | Render de fórmulas | MIT | `vendor/katex/` en el sitio publicado (se copia `LICENSE` junto a los archivos); respaldo en `cdn.jsdelivr.net` |
| jsPDF 2.5.1 (UMD) | Descarga de diplomas en PDF | MIT | `cdnjs.cloudflare.com`, solo al pulsar «Descargar diploma» |
| Google Translate (widget) | Traducción de la página bajo demanda | Términos de Google | `translate.google.com`, solo al pulsar «Traducir» |
| Fuentes de KaTeX | Render de fórmulas | SIL Open Font License 1.1 | dentro de `vendor/katex/fonts/` |
| `palmer-penguins.csv` | Datos reales de ejemplo | CC0 1.0 (Horst, Hill & Gorman, 2020) | `es/datos/` |

El texto de la licencia MIT de KaTeX está en `node_modules/katex/LICENSE` tras `npm ci` y se copia a `vendor/katex/LICENSE` en el despliegue. El código, los textos y los cuatro conjuntos de datos simulados de este proyecto se publican bajo MIT (ver `LICENSE`).
