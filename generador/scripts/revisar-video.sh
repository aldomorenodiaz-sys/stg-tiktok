#!/bin/bash
# Control de calidad: busca cuadros con "saltos" (glitch, cortes, rayas) comparando cada cuadro con el anterior.
# Un salto aislado (sube y baja en 1 cuadro) es sospechoso; las transiciones suben de forma gradual.
# Uso: revisar-video.sh video.mp4   → imprime OK o la lista de cuadros sospechosos.
V="$1"
ffmpeg -v error -i "$V" -vf "scale=270:480,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null - 2>/dev/null \
 | awk -F= '/YAVG/{v[n++]=$2} END{
   bad=0;
   for(i=1;i<n-1;i++){ a=v[i-1]; b=v[i]; c=v[i+1]; m=(a>c?a:c);
     if(b>6 && b>3*m+2){ printf("  cuadro %d: salto %.1f (vecinos %.1f / %.1f)\n", i+1, b, a, c); bad++ } }
   if(bad==0) print "OK sin saltos raros"; else print bad " cuadros sospechosos";
 }'
# Rayas / bloques: cuadros con mucho detalle horizontal anormal (diferencia entre filas vecinas)
ffmpeg -v error -i "$V" -vf "fps=6,scale=540:960,signalstats" -f null - 2>/dev/null >/dev/null
