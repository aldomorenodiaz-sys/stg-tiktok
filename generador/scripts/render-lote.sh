#!/bin/bash
# Uso: scripts/render-lote.sh AAAA-MM-DD id1 id2 ...
set -e
fecha=$1; shift
mkdir -p ../videos/$fecha
for id in "$@"; do
  [ -f ../videos/$fecha/$id.mp4 ] && continue
  npx remotion render $id ../videos/$fecha/$id.mp4 --codec=h264 --crf=23 --x264-preset=veryfast --concurrency=2 --log=error
  echo "OK $id"
done
