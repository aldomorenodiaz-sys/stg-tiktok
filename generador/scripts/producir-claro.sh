#!/bin/bash
# Produce el lote Claro: música → render → revisión → versión comprimida para TikTok (<3.8 MB) → revisión.
cd "$(dirname "$0")/.."
PLAN=../videos/claro/plan.json
mkdir -p public/musica ../videos/claro /home/claude/tt_upload/claro
python3 -c "import json;[print(x['id'],x['estilo'],x['semilla'],x['frames']) for x in json.load(open('$PLAN'))]" > /tmp/plan.txt; while read -u 3 id estilo sem fr; do
  dur=$(python3 -c "print($fr/30+0.3)")
  [ -f public/musica/$id.wav ] || python3 scripts/musica2.py public/musica/$id.wav $estilo $sem $dur >/dev/null
  if [ ! -f ../videos/claro/$id.mp4 ]; then
    npx remotion render $id ../videos/claro/$id.mp4 --codec=h264 --crf=20 --x264-preset=veryfast --concurrency=2 --log=error </dev/null || { echo "FALLO_RENDER $id"; continue; }
  fi
  q=$(scripts/revisar-video.sh ../videos/claro/$id.mp4 | tail -1)
  vb=$(python3 -c "print(int(3.55e6*8/($fr/30) - 110000))")
  out=/home/claude/tt_upload/claro/$id.mp4
  ffmpeg -v error -y -i ../videos/claro/$id.mp4 -c:v libx264 -preset medium -b:v $vb -pass 1 -passlogfile /tmp/p_$id -an -f null /dev/null </dev/null && \
  ffmpeg -v error -y -i ../videos/claro/$id.mp4 -c:v libx264 -preset medium -b:v $vb -pass 2 -passlogfile /tmp/p_$id -c:a aac -b:a 96k -movflags +faststart $out </dev/null
  q2=$(scripts/revisar-video.sh $out | tail -1)
  kb=$(( $(stat -c %s $out) / 1024 ))
  echo "OK $id | original: $q | subida: $q2 | ${kb} KB"
done 3< /tmp/plan.txt
echo FIN
