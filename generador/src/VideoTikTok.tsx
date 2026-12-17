import React from "react";
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { Escena, Tema, Video } from "./types";
import { Codigo, FUENTE, FilaTeclas, Fondo, Fuentes, Ruta, TextoCinetico } from "./fx";
import { Icono } from "./Iconos";

export const TRANS = 12;

export const duracionEscena = (e: Escena): number => {
  if (e.tipo === "gancho") return 105;
  if (e.tipo === "cierre") return 100;
  if (e.tipo === "dato") return 140;
  let d = 130;
  if (e.codigo) d += 40;
  if (e.teclas?.win && e.teclas?.mac) d += 20;
  if (e.ruta) d += 15;
  return d;
};

export const duracionVideo = (v: Video) => v.escenas.reduce((a, e) => a + duracionEscena(e), 0) - TRANS * (v.escenas.length - 1);

const Etiqueta: React.FC<{ texto: string; tema: Tema }> = ({ texto, tema }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 2, fps, config: { damping: 12 } });
  return (
    <div
      style={{
        padding: "16px 40px",
        borderRadius: 60,
        background: tema.acento,
        color: "#111",
        fontFamily: FUENTE,
        fontWeight: 900,
        fontSize: 42,
        letterSpacing: 4,
        transform: `scale(${s}) rotate(${(1 - s) * -8}deg)`,
      }}
    >
      {texto}
    </div>
  );
};

const Numero: React.FC<{ n: number; tema: Tema }> = ({ n, tema }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 11, stiffness: 140 } });
  return (
    <div
      style={{
        width: 150,
        height: 150,
        borderRadius: 75,
        border: `6px solid ${tema.acento2}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FUENTE,
        fontWeight: 900,
        fontSize: 84,
        color: tema.acento2,
        transform: `scale(${s}) rotate(${(1 - s) * 180}deg)`,
        boxShadow: `0 0 40px ${tema.acento2}55`,
      }}
    >
      {n}
    </div>
  );
};

const Detalle: React.FC<{ texto: string; retraso: number }> = ({ texto, retraso }) => {
  const f = useCurrentFrame();
  const op = interpolate(f - retraso, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        fontFamily: FUENTE,
        fontWeight: 600,
        fontSize: 48,
        lineHeight: 1.3,
        color: "#e8ecff",
        textAlign: "center",
        opacity: op,
        transform: `translateY(${(1 - op) * 20}px)`,
        maxWidth: 900,
      }}
    >
      {texto}
    </div>
  );
};

const Caja: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ padding: "230px 90px 260px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 56 }}>
    {children}
  </AbsoluteFill>
);

const EscenaVista: React.FC<{ e: Escena; tema: Tema }> = ({ e, tema }) => {
  const f = useCurrentFrame();
  if (e.tipo === "gancho") {
    return (
      <Caja>
        <Etiqueta texto={e.etiqueta} tema={tema} />
        <Icono nombre={e.icono} tema={tema} />
        <TextoCinetico texto={e.titulo} tam={100} acento={tema.acento} retraso={6} />
        {e.sub && <Detalle texto={e.sub} retraso={30} />}
      </Caja>
    );
  }
  if (e.tipo === "paso") {
    let r = 16;
    return (
      <Caja>
        <Numero n={e.n} tema={tema} />
        <TextoCinetico texto={e.titulo} tam={86} acento={tema.acento} retraso={6} />
        {e.ruta && <Ruta pasos={e.ruta} retraso={(r += 10)} tema={tema} />}
        {e.teclas?.win && <FilaTeclas etiqueta="WINDOWS" teclas={e.teclas.win} retraso={(r += 10)} tema={tema} />}
        {e.teclas?.mac && <FilaTeclas etiqueta="MAC" teclas={e.teclas.mac} retraso={(r += 22)} tema={tema} />}
        {e.codigo && <Codigo codigo={e.codigo} retraso={(r += 14)} tema={tema} />}
        {e.detalle && <Detalle texto={e.detalle} retraso={(r += 18)} />}
      </Caja>
    );
  }
  if (e.tipo === "dato") {
    const pulso = 1 + Math.sin(f / 8) * 0.02;
    return (
      <Caja>
        {e.grande ? (
          <div
            style={{
              fontFamily: FUENTE,
              fontWeight: 900,
              fontSize: 260,
              lineHeight: 1,
              background: `linear-gradient(180deg, #ffffff 10%, ${tema.acento2} 90%)`,
              WebkitBackgroundClip: "text",
              color: "transparent",
              transform: `scale(${interpolate(f, [0, 14], [1.6, 1], { extrapolateRight: "clamp" }) * pulso})`,
              opacity: interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp" }),
              filter: `drop-shadow(0 0 30px ${tema.acento2}88)`,
            }}
          >
            {e.grande}
          </div>
        ) : (
          <Numero n={e.n} tema={tema} />
        )}
        <TextoCinetico texto={e.titulo} tam={88} acento={tema.acento} retraso={8} />
        {e.detalle && <Detalle texto={e.detalle} retraso={30} />}
      </Caja>
    );
  }
  // cierre
  const giro = Math.sin(f / 6) * 6;
  return (
    <Caja>
      <TextoCinetico texto={e.titulo} tam={104} acento={tema.acento} retraso={2} />
      <Detalle texto={e.sub} retraso={22} />
      <div
        style={{
          fontFamily: FUENTE,
          fontWeight: 900,
          fontSize: 150,
          color: tema.acento,
          transform: `translateY(${Math.abs(giro) * 4}px)`,
          textShadow: `0 0 40px ${tema.acento}`,
          opacity: interpolate(f, [26, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        ↓
      </div>
    </Caja>
  );
};

// Barra de progreso por escenas (arriba): ayuda a que la gente se quede hasta el final.
const Progreso: React.FC<{ v: Video }> = ({ v }) => {
  const f = useCurrentFrame();
  const total = duracionVideo(v);
  return (
    <div style={{ position: "absolute", top: 120, left: 90, right: 90, height: 12, borderRadius: 6, background: "rgba(255,255,255,0.18)", overflow: "hidden" }}>
      <div style={{ width: `${(f / total) * 100}%`, height: "100%", background: v.tema.acento, boxShadow: `0 0 20px ${v.tema.acento}` }} />
    </div>
  );
};

export const VideoTikTok: React.FC<{ video: Video }> = ({ video }) => {
  const { durationInFrames, fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Fuentes />
      <Fondo tema={video.tema} />
      <TransitionSeries>
        {video.escenas.flatMap((e, i) => {
          const items = [
            <TransitionSeries.Sequence key={`s${i}`} durationInFrames={duracionEscena(e)}>
              <EscenaVista e={e} tema={video.tema} />
            </TransitionSeries.Sequence>,
          ];
          if (i < video.escenas.length - 1) {
            items.push(
              <TransitionSeries.Transition
                key={`t${i}`}
                presentation={i % 2 === 0 ? slide({ direction: "from-right" }) : fade()}
                timing={linearTiming({ durationInFrames: TRANS })}
              />,
            );
          }
          return items;
        })}
      </TransitionSeries>
      <Progreso v={video} />
      <Audio
        src={staticFile("musica.wav")}
        volume={(fr) => interpolate(fr, [0, 10, durationInFrames - fps, durationInFrames], [0, 0.55, 0.55, 0], { extrapolateRight: "clamp" })}
      />
    </AbsoluteFill>
  );
};
