#!/bin/bash
# Renderiza el lote semanal por día y deja una copia comprimida (<3.8 MB) para subir a TikTok Studio.
cd "$(dirname "$0")/.."
for dia in 2026-12-18 2026-12-19 2026-12-20; do
  ids=$(node -e "const s=require('fs').readFileSync('src/lote-semana-51.ts','utf8');const r=[...s.matchAll(/dia: \"$dia\", id: \"([^\"]+)\"/g)].map(m=>m[1]);console.log(r.join(' '))")
  mkdir -p ../videos/$dia /home/claude/tt_upload/$dia
  for id in $ids; do
    if [ ! -f ../videos/$dia/$id.mp4 ]; then
      npx remotion render $id ../videos/$dia/$id.mp4 --codec=h264 --crf=23 --x264-preset=veryfast --concurrency=2 --log=error || { echo "FALLO $id"; continue; }
    fi
    [ -f /home/claude/tt_upload/$dia/$id.mp4 ] && [ ../videos/$dia/$id.mp4 -ot /home/claude/tt_upload/$dia/$id.mp4 ] && { echo "OK $dia $id"; continue; }
    ffmpeg -v error -y -i ../videos/$dia/$id.mp4 -c:v libx264 -preset veryfast -b:v 1050k -maxrate 1250k -bufsize 2500k -c:a aac -b:a 96k -movflags +faststart /home/claude/tt_upload/$dia/$id.mp4
    echo "OK $dia $id"
  done
done
echo FIN
