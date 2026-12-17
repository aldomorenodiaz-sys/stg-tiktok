import React from "react";
import { interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Tema } from "./types";

// Íconos propios en SVG (trazos que se dibujan). Sin logotipos de terceros.
const RUTAS: Record<string, string[]> = {
  wifi: ["M30 80 Q100 20 170 80", "M55 105 Q100 65 145 105", "M80 130 Q100 112 120 130", "M100 155 L100 156"],
  recorte: ["M40 40 L80 40 M40 40 L40 80", "M160 40 L120 40 M160 40 L160 80", "M40 160 L80 160 M40 160 L40 120", "M160 160 L120 160 M160 160 L160 120", "M75 100 L125 100"],
  pestana: ["M25 70 L25 165 L175 165 L175 70 Z", "M25 70 L25 45 L85 45 L95 70", "M100 140 L100 100 M80 115 L100 95 L120 115"],
  portapapeles: ["M50 45 L150 45 L150 175 L50 175 Z", "M80 30 L120 30 L120 55 L80 55 Z", "M70 90 L130 90", "M70 115 L130 115", "M70 140 L110 140"],
  escoba: ["M140 30 L95 115", "M60 115 L130 115 L150 175 L45 175 Z", "M75 140 L70 175 M100 140 L100 175 M125 140 L130 175"],
  celular: ["M65 20 L135 20 Q148 20 148 33 L148 167 Q148 180 135 180 L65 180 Q52 180 52 167 L52 33 Q52 20 65 20 Z", "M90 160 L110 160", "M110 55 L85 100 L110 100 L90 145"],
  cohete: ["M100 20 Q140 60 135 130 L65 130 Q60 60 100 20 Z", "M100 70 L100 71", "M65 110 L40 145 L68 135", "M135 110 L160 145 L132 135", "M85 145 L100 180 L115 145"],
  bicho: ["M100 60 Q125 60 125 100 Q125 150 100 150 Q75 150 75 100 Q75 60 100 60 Z", "M100 60 Q100 45 100 40 M88 45 L78 28 M112 45 L122 28", "M75 85 L40 70 M75 105 L35 105 M78 125 L42 145", "M125 85 L160 70 M125 105 L165 105 M122 125 L158 145"],
  qr: ["M30 30 L80 30 L80 80 L30 80 Z", "M120 30 L170 30 L170 80 L120 80 Z", "M30 120 L80 120 L80 170 L30 170 Z", "M48 48 L62 48 L62 62 L48 62 Z", "M138 48 L152 48 L152 62 L138 62 Z", "M48 138 L62 138 L62 152 L48 152 Z", "M120 120 L140 120 M160 120 L170 120 M120 145 L145 145 M155 145 L170 170 M120 170 L135 170"],
  mensaje: ["M30 45 L170 45 Q180 45 180 55 L180 125 Q180 135 170 135 L80 135 L45 165 L50 135 L30 135 Q20 135 20 125 L20 55 Q20 45 30 45 Z", "M55 80 L145 80", "M55 105 L120 105"],
  cafe: ["M40 80 L150 80 L140 170 L50 170 Z", "M150 100 Q180 100 175 125 Q170 145 145 145", "M75 60 Q65 45 80 30", "M100 60 Q90 45 105 30", "M125 60 Q115 45 130 30"],
};

export const Icono: React.FC<{ nombre: string; tema: Tema; tam?: number }> = ({ nombre, tema, tam = 380 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rutas = RUTAS[nombre] ?? RUTAS.cohete;
  const s = spring({ frame: f, fps, config: { damping: 12 } });
  const flota = Math.sin(f / 14) * 10;
  return (
    <div style={{ position: "relative", width: tam, height: tam, transform: `translateY(${flota}px) scale(${0.6 + s * 0.4})`, opacity: s }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: tam,
          background: `radial-gradient(circle, ${tema.acento}40 0%, transparent 65%)`,
          transform: `scale(${1 + Math.sin(f / 10) * 0.06})`,
        }}
      />
      {new Array(8).fill(0).map((_, i) => {
        const a = (i / 8) * Math.PI * 2 + f / 40;
        const r = tam * 0.48 + random(`r${i}`) * 20;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: tam / 2 + Math.cos(a) * r - 6,
              top: tam / 2 + Math.sin(a) * r - 6,
              width: 12,
              height: 12,
              borderRadius: 6,
              background: i % 2 ? tema.acento : tema.acento2,
              opacity: 0.8 * s,
            }}
          />
        );
      })}
      <svg viewBox="0 0 200 200" width={tam} height={tam} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {rutas.map((d, i) => {
          const p = interpolate(f, [6 + i * 4, 30 + i * 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={i % 2 ? tema.acento2 : tema.acento}
              strokeWidth={11}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - p}
              style={{ filter: `drop-shadow(0 0 10px ${tema.acento}aa)` }}
            />
          );
        })}
      </svg>
    </div>
  );
};
