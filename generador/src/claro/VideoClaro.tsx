import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { Fuentes, FUENTE } from "../fx";
import { EscenaClaro, Ilustracion, VideoClaro } from "./tipos";
import { Anio, Binario, CalendarioPiedra, Comando, Emojis, Lista, NumeroGrande, Ruta, TablaMaya, Teclas } from "./piezas";
import { Anillos, C, Dispositivos, Engrane, FondoClaro, Login, Marco, Navegador, NumeroPaso, Pildora, Router, TarjetaBrillo, Titulo, useEntrada } from "./piezas";

export const TRANS_C = 14;

export const durEscena = (e: EscenaClaro) => (e.tipo === "gancho" ? 100 : e.tipo === "paso" || e.tipo === "capitulo" ? 128 : e.tipo === "tarjeta" ? 115 : 95);
export const durVideoClaro = (v: VideoClaro) => v.escenas.reduce((a, e) => a + durEscena(e), 0) - TRANS_C * (v.escenas.length - 1);

const Ilus: React.FC<{ i: Ilustracion }> = ({ i }) => {
  if (i.tipo === "router") return <Router />;
  if (i.tipo === "navegador") return <Navegador url={i.url} />;
  if (i.tipo === "login") return <Login />;
  if (i.tipo === "dispositivos") return <Dispositivos items={i.items} />;
  if (i.tipo === "tablaMaya") return <TablaMaya />;
  if (i.tipo === "calendario") return <CalendarioPiedra />;
  if (i.tipo === "binario") return <Binario />;
  if (i.tipo === "teclas") return <Teclas teclas={i.teclas} />;
  if (i.tipo === "ruta") return <Ruta pasos={i.pasos} />;
  if (i.tipo === "emojis") return <Emojis emojis={i.emojis} flechas={i.flechas} etiquetas={i.etiquetas} />;
  if (i.tipo === "lista") return <Lista items={i.items} />;
  if (i.tipo === "comando") return <Comando texto={i.texto} />;
  if (i.tipo === "numero") return <NumeroGrande valor={i.valor} prefijo={i.prefijo} sufijo={i.sufijo} texto={i.texto} />;
  return null;
};

// Zoom lento de "cámara" en cada escena, como en el anuncio.
const Camara: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const z = interpolate(f, [0, durationInFrames], [1, 1.05]);
  return <AbsoluteFill style={{ transform: `scale(${z})` }}>{children}</AbsoluteFill>;
};

const Sub: React.FC<{ texto: string; retraso: number }> = ({ texto, retraso }) => {
  const s = useEntrada(retraso, 14, 120);
  const partes = texto.split(/(_[^_]+_|\*[^*]+\*)/);
  return (
    <div style={{ fontFamily: FUENTE, fontWeight: 700, fontSize: 44, color: "#3f4f66", textAlign: "center", lineHeight: 1.3, opacity: s, transform: `translateY(${(1 - s) * 24}px)`, padding: "0 70px" }}>
      {partes.map((p, k) => (p.startsWith("_") || p.startsWith("*") ? <span key={k} style={{ color: p.startsWith("_") ? C.azul : C.verde, fontWeight: 800 }}>{p.slice(1, -1)}</span> : <span key={k}>{p}</span>))}
    </div>
  );
};

const Vista: React.FC<{ e: EscenaClaro }> = ({ e }) => {
  if (e.tipo === "gancho") {
    return (
      <Camara>
        <Anillos />
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 60px", gap: 40 }}>
          <Pildora texto={e.etiqueta} />
          <Titulo texto={e.titulo} tam={116} retraso={6} />
          {e.sub ? <Sub texto={e.sub} retraso={28} /> : null}
        </AbsoluteFill>
      </Camara>
    );
  }
  if (e.tipo === "paso") {
    return (
      <Camara>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 46, padding: "0 50px" }}>
          <div style={{ position: "relative", height: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Ilus i={e.ilustracion} />
            {e.ilustracion.tipo === "router" ? (
              <>
                <Engrane x={-120} y={40} color={C.azul} />
                <Engrane x={600} y={60} color={C.verde} tam={56} />
              </>
            ) : null}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            <NumeroPaso n={e.n} />
            <Titulo texto={e.titulo} tam={76} retraso={8} />
            {e.sub ? <Sub texto={e.sub} retraso={22} /> : null}
          </div>
        </AbsoluteFill>
      </Camara>
    );
  }
  if (e.tipo === "capitulo") {
    return (
      <Camara>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 46, padding: "0 50px" }}>
          <div style={{ height: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Ilus i={e.ilustracion} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            <Anio texto={e.anio} />
            <Titulo texto={e.titulo} tam={72} retraso={8} />
            {e.sub ? <Sub texto={e.sub} retraso={22} /> : null}
          </div>
        </AbsoluteFill>
      </Camara>
    );
  }
  if (e.tipo === "tarjeta") {
    return (
      <Camara>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <TarjetaBrillo arriba={e.arriba} grande={e.grande} abajo={e.abajo} icono={e.icono} />
        </AbsoluteFill>
      </Camara>
    );
  }
  return (
    <Camara>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 60, padding: "0 70px" }}>
        <Titulo texto={e.titulo} tam={104} />
        <BotonCierre texto={e.boton} />
      </AbsoluteFill>
    </Camara>
  );
};

const BotonCierre: React.FC<{ texto: string }> = ({ texto }) => {
  const s = useEntrada(16, 9, 160);
  const f = useCurrentFrame();
  const latido = 1 + Math.max(0, Math.sin((f - 30) / 6)) * 0.04;
  return (
    <div style={{ padding: "34px 70px", borderRadius: 80, background: `linear-gradient(115deg,${C.verde},${C.azul})`, color: "#fff", fontFamily: FUENTE, fontWeight: 900, fontSize: 50, whiteSpace: "nowrap", boxShadow: `0 24px 50px ${C.azul}55`, transform: `scale(${s * latido})`, display: "flex", alignItems: "center", gap: 22 }}>
      <svg width={54} height={54} viewBox="0 0 54 54"><path d="M27 8 L27 40 M13 28 L27 42 L41 28" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg>
      {texto}
    </div>
  );
};

const Progreso: React.FC<{ total: number }> = ({ total }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top: 170, left: 330, right: 330, height: 10, borderRadius: 6, background: "#0f21371a", overflow: "hidden" }}>
      <div style={{ width: `${(f / total) * 100}%`, height: "100%", background: `linear-gradient(90deg,${C.verde},${C.azul})` }} />
    </div>
  );
};

export const VideoClaroComp: React.FC<{ video: VideoClaro }> = ({ video }) => {
  const { durationInFrames, fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Fuentes />
      <FondoClaro />
      <TransitionSeries>
        {video.escenas.flatMap((e, i) => {
          const items = [
            <TransitionSeries.Sequence key={`s${i}`} durationInFrames={durEscena(e)}>
              <Vista e={e} />
            </TransitionSeries.Sequence>,
          ];
          if (i < video.escenas.length - 1)
            items.push(
              <TransitionSeries.Transition
                key={`t${i}`}
                presentation={slide({ direction: i % 2 === 0 ? "from-bottom" : "from-right" })}
                timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANS_C })}
              />,
            );
          return items;
        })}
      </TransitionSeries>
      <Marco arriba={video.categoria === "historia" ? "HISTORIAS DE TECNOLOGÍA" : "TIPS DE TECNOLOGÍA"} abajo={video.categoria === "historia" ? "Sigue para más historias" : "Sigue para más tips"} ocultarAbajoDesde={durationInFrames - durEscena(video.escenas[video.escenas.length - 1])} />
      <Progreso total={durationInFrames} />
      <Audio
        src={staticFile(`musica/${video.id}.wav`)}
        volume={(fr) => interpolate(fr, [0, 8, durationInFrames - fps, durationInFrames], [0, 0.6, 0.6, 0], { extrapolateRight: "clamp" })}
      />
    </AbsoluteFill>
  );
};
