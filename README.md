# stg-tiktok

Videos verticales (1080×1920) para TikTok: tips de informática y "¿Sabías que…?" de tecnología.

## Estructura
- `generador/` — proyecto Remotion.
  - `src/videos.ts` — guiones de cada video: escenas, colores, descripción y hashtags. `*palabra*` = resaltado.
  - `src/VideoTikTok.tsx` — motor de escenas (gancho → pasos/datos → cierre), barra de progreso y música.
  - `src/fx.tsx` — fondo animado, texto cinético, teclas, ruta de menús, terminal.
  - `src/Iconos.tsx` — íconos propios en SVG (sin logotipos de terceros).
  - `public/musica.wav` — pista original generada con `scripts/musica.py`.
  - `scripts/render-lote.sh` — renderiza un lote: `scripts/render-lote.sh AAAA-MM-DD id1 id2 …`
  - `scripts/exportar-textos.mjs` — genera `videos/<fecha>/publicacion.json` con el texto de cada video.
- `videos/<fecha>/` — MP4 finales + `publicacion.json`.

## Publicación
Se sube desde TikTok Studio (tiktok.com/tiktokstudio/upload). Windsor no sirve para TikTok con estos archivos:
TikTok rechaza URLs que no estén en un dominio verificado por la app de Windsor.
