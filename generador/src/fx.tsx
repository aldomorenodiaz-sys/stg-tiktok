import React from "react";
import { AbsoluteFill, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Tema } from "./types";

export const FUENTE = "Montserrat";
export const MONO = "MonoTT";

export const Fuentes: React.FC = () => (
  <style>{`
    @font-face { font-family: '${FUENTE}'; src: url('${staticFile("fonts/Montserrat.ttf")}') format('truetype'); font-weight: 100 900; }
    @font-face { font-family: '${MONO}'; src: url('${staticFile("fonts/Mono.ttf")}') format('truetype'); font-weight: 700; }
  `}</style>
);

// Fondo: degradado, dos luces que se mueven, rejilla en perspectiva y partículas.
export const Fondo: React.FC<{ tema: Tema }> = ({ tema }) => {
  const f = useCurrentFrame();
  const x1 = 30 + Math.sin(f / 70) * 18;
  const y1 = 28 + Math.cos(f / 90) * 10;
  const x2 = 70 + Math.cos(f / 80) * 18;
  const y2 = 72 + Math.sin(f / 60) * 10;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(160deg, ${tema.fondoA} 0%, ${tema.fondoB} 140%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${x1}% ${y1}%, ${tema.fondoB}cc 0%, transparent 45%)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${x2}% ${y2}%, ${tema.acento2}33 0%, transparent 40%)` }} />
      <div
        style={{
          position: "absolute",
          left: -540,
          right: -540,
          bottom: -200,
          height: 900,
          transform: "perspective(700px) rotateX(62deg)",
          backgroundImage: `linear-gradient(${tema.acento2}22 2px, transparent 2px), linear-gradient(90deg, ${tema.acento2}22 2px, transparent 2px)`,
          backgroundSize: "90px 90px",
          backgroundPosition: `0 ${(f * 2) % 90}px`,
          maskImage: "linear-gradient(transparent, black 60%)",
        }}
      />
      {new Array(26).fill(0).map((_, i) => {
        const px = random(`x${i}`) * 1080;
        const vel = 0.6 + random(`v${i}`) * 1.4;
        const py = (random(`y${i}`) * 2100 - f * vel) % 2100;
        const s = 3 + random(`s${i}`) * 6;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px,
              top: py < 0 ? py + 2100 : py,
              width: s,
              height: s,
              borderRadius: s,
              background: i % 3 === 0 ? tema.acento : "#ffffff",
              opacity: 0.25 + random(`o${i}`) * 0.35,
            }}
          />
        );
      })}
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, transparent 55%, rgba(0,0,0,0.45) 100%)" }} />
    </AbsoluteFill>
  );
};

// Texto con *resaltado*, entra palabra por palabra.
export const TextoCinetico: React.FC<{
  texto: string;
  tam: number;
  color?: string;
  acento: string;
  retraso?: number;
  peso?: number;
  alto?: number;
}> = ({ texto, tam, color = "#fff", acento, retraso = 0, peso = 900, alto = 1.08 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Palabras separadas por espacio; dentro de cada una, tramos *resaltados* (pueden abarcar varias palabras).
  type Trozo = { t: string; hl: boolean };
  const palabras: Trozo[][] = [];
  let enHl = false;
  texto.split(" ").filter(Boolean).forEach((w) => {
    const trozos: Trozo[] = [];
    w.split(/(\*)/).forEach((x) => {
      if (x === "*") enHl = !enHl;
      else if (x) trozos.push({ t: x, hl: enHl });
    });
    palabras.push(trozos);
  });
  return (
    <div style={{ fontFamily: FUENTE, fontWeight: peso, fontSize: tam, lineHeight: alto, color, textAlign: "center", letterSpacing: -1 }}>
      {palabras.map((w, i) => {
        const s = spring({ frame: f - retraso - i * 3, fps, config: { damping: 14, stiffness: 160 } });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              marginRight: tam * 0.26,
              transform: `translateY(${(1 - s) * 60}px) scale(${0.7 + s * 0.3})`,
              opacity: s,
            }}
          >
            {w.map((t, j) => (
              <span
                key={j}
                style={{
                  color: t.hl ? acento : color,
                  textShadow: t.hl ? `0 0 ${tam * 0.4}px ${acento}66` : "0 6px 24px rgba(0,0,0,0.35)",
                }}
              >
                {t.t}
              </span>
            ))}
          </span>
        );
      })}
    </div>
  );
};

export const Tecla: React.FC<{ k: string; retraso: number; acento: string }> = ({ k, retraso, acento }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - retraso, fps, config: { damping: 10, stiffness: 180 } });
  // "presionar" la tecla un momento después de aparecer
  const press = interpolate(f - retraso, [18, 22, 28], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        minWidth: 130,
        height: 130,
        padding: "0 30px",
        borderRadius: 26,
        background: "linear-gradient(180deg,#ffffff,#d9dde8)",
        boxShadow: `0 ${12 - press * 8}px 0 #8a90a6, 0 20px 40px rgba(0,0,0,0.4)${press > 0.1 ? `, 0 0 50px ${acento}` : ""}`,
        transform: `translateY(${press * 8}px) scale(${s})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: k.length > 4 ? 44 : 56,
        color: "#151a2e",
      }}
    >
      {k}
    </div>
  );
};

export const FilaTeclas: React.FC<{ etiqueta: string; teclas: string[]; retraso: number; tema: Tema }> = ({ etiqueta, teclas, retraso, tema }) => {
  const f = useCurrentFrame();
  const op = interpolate(f - retraso, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: op }}>
      <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 38, letterSpacing: 6, color: tema.acento2 }}>{etiqueta}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap", justifyContent: "center" }}>
        {teclas.map((k, i) => (
          <React.Fragment key={i}>
            {i > 0 && <div style={{ fontFamily: FUENTE, fontWeight: 900, fontSize: 56, color: "#fff" }}>+</div>}
            <Tecla k={k} retraso={retraso + 4 + i * 5} acento={tema.acento} />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export const Ruta: React.FC<{ pasos: string[]; retraso: number; tema: Tema }> = ({ pasos, retraso, tema }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      {pasos.map((p, i) => {
        const s = spring({ frame: f - retraso - i * 8, fps, config: { damping: 14 } });
        return (
          <React.Fragment key={i}>
            {i > 0 && <div style={{ fontSize: 50, color: tema.acento, opacity: s, fontFamily: FUENTE, fontWeight: 900 }}>↓</div>}
            <div
              style={{
                padding: "22px 46px",
                borderRadius: 24,
                background: "rgba(255,255,255,0.12)",
                border: `3px solid ${i === pasos.length - 1 ? tema.acento : "rgba(255,255,255,0.35)"}`,
                fontFamily: FUENTE,
                fontWeight: 800,
                fontSize: 52,
                color: "#fff",
                transform: `translateX(${(1 - s) * -120}px)`,
                opacity: s,
              }}
            >
              {p}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const Codigo: React.FC<{ codigo: string; retraso: number; tema: Tema }> = ({ codigo, retraso, tema }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor((f - retraso) * 1.6));
  const visible = codigo.slice(0, n);
  const cursor = Math.floor(f / 8) % 2 === 0;
  return (
    <div
      style={{
        width: 900,
        borderRadius: 28,
        background: "#0b0d14ee",
        border: `3px solid ${tema.acento2}88`,
        boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", gap: 14, padding: "20px 26px", background: "#ffffff14" }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <div key={c} style={{ width: 22, height: 22, borderRadius: 11, background: c }} />
        ))}
      </div>
      <div style={{ padding: "34px 36px 40px", fontFamily: MONO, fontSize: codigo.length > 30 ? 42 : 64, color: tema.acento, lineHeight: 1.35, wordBreak: "normal", overflowWrap: "anywhere" }}>
        <span style={{ color: "#7c8399" }}>&gt; </span>
        {visible}
        <span style={{ opacity: cursor ? 1 : 0 }}>▌</span>
      </div>
    </div>
  );
};
