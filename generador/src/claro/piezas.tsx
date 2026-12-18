import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { FUENTE, MONO } from "../fx";

export const C = {
  tinta: "#0f2137",
  gris: "#4a5a70",
  verde: "#12b886",
  azul: "#1c6fe0",
  rojo: "#ef4b5f",
  blanco: "#ffffff",
};

export const useEntrada = (retraso = 0, damping = 13, stiffness = 140) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - retraso, fps, config: { damping, stiffness } });
};

// Fondo claro con luces verde y azul que flotan, y puntos.
export const FondoClaro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(170deg,#f6fcfa 0%,#eef6fb 55%,#dcebfb 100%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 900, height: 900, borderRadius: 900, left: -300 + Math.sin(f / 60) * 60, top: 80 + Math.cos(f / 75) * 50, background: "radial-gradient(circle,#7fe0bd88 0%,transparent 65%)", filter: "blur(30px)" }} />
      <div style={{ position: "absolute", width: 1000, height: 1000, borderRadius: 1000, right: -380 + Math.cos(f / 70) * 60, bottom: -260 + Math.sin(f / 65) * 50, background: "radial-gradient(circle,#7fb6f588 0%,transparent 65%)", filter: "blur(30px)" }} />
      <div style={{ position: "absolute", width: 600, height: 600, borderRadius: 600, right: -150, top: -150, background: "radial-gradient(circle,#ffffffcc 0%,transparent 70%)" }} />
      {new Array(34).fill(0).map((_, i) => {
        const x = random(`px${i}`) * 1080 + Math.sin(f / 40 + i) * 8;
        const vy = 0.25 + random(`pv${i}`) * 0.6;
        let y = (random(`py${i}`) * 1950 - f * vy) % 1950;
        if (y < 0) y += 1950;
        const s = 5 + random(`ps${i}`) * 7;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: s, background: i % 2 ? C.azul : C.verde, opacity: 0.18 + random(`po${i}`) * 0.35 }} />;
      })}
    </AbsoluteFill>
  );
};

export const Marco: React.FC<{ ocultarAbajoDesde: number; arriba: string; abajo: string }> = ({ ocultarAbajoDesde, arriba, abajo }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [ocultarAbajoDesde, ocultarAbajoDesde + 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
  <>
    <div style={{ position: "absolute", top: 110, width: "100%", textAlign: "center", fontFamily: FUENTE, fontWeight: 800, fontSize: 30, letterSpacing: 9, color: C.tinta, opacity: 0.85 }}>
      {arriba}
    </div>
    <div style={{ position: "absolute", bottom: 120, width: "100%", textAlign: "center", fontFamily: FUENTE, fontWeight: 700, fontSize: 32, color: C.gris, opacity: op }}>
      {abajo}
    </div>
  </>
  );
};

// Texto con *resaltado* (verde) y _resaltado_ (azul); entra palabra por palabra.
export const Titulo: React.FC<{ texto: string; tam: number; retraso?: number; color?: string; peso?: number }> = ({ texto, tam, retraso = 0, color = C.tinta, peso = 900 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  type T = { t: string; c: string | null };
  const palabras: T[][] = [];
  let modo: string | null = null;
  texto.split(" ").filter(Boolean).forEach((w) => {
    const tr: T[] = [];
    w.split(/([*_])/).forEach((x) => {
      if (x === "*") modo = modo === C.verde ? null : C.verde;
      else if (x === "_") modo = modo === C.azul ? null : C.azul;
      else if (x) tr.push({ t: x, c: modo });
    });
    palabras.push(tr);
  });
  return (
    <div style={{ fontFamily: FUENTE, fontWeight: peso, fontSize: tam, lineHeight: 1.1, color, textAlign: "center", letterSpacing: -1.5 }}>
      {palabras.map((w, i) => {
        const s = spring({ frame: f - retraso - i * 2.5, fps, config: { damping: 12, stiffness: 150 } });
        return (
          <span key={i} style={{ display: "inline-block", marginRight: tam * 0.25, transform: `translateY(${(1 - s) * 50}px) scale(${0.6 + s * 0.4})`, opacity: s }}>
            {w.map((t, j) => (
              <span key={j} style={{ color: t.c ?? color }}>{t.t}</span>
            ))}
          </span>
        );
      })}
    </div>
  );
};

export const Pildora: React.FC<{ texto: string; retraso?: number; color?: string }> = ({ texto, retraso = 0, color = C.azul }) => {
  const s = useEntrada(retraso, 11, 170);
  return (
    <div style={{ display: "inline-block", padding: "16px 40px", borderRadius: 60, background: color, color: "#fff", fontFamily: FUENTE, fontWeight: 800, fontSize: 38, letterSpacing: 4, boxShadow: `0 14px 34px ${color}55`, transform: `scale(${s})` }}>
      {texto}
    </div>
  );
};

// Anillos que pulsan detrás del gancho.
export const Anillos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      {[0, 1, 2].map((i) => {
        const p = ((f + i * 30) % 90) / 90;
        const d = 300 + p * 700;
        return <div key={i} style={{ position: "absolute", width: d, height: d, borderRadius: d, border: `3px solid ${C.azul}`, opacity: (1 - p) * 0.35 }} />;
      })}
      <div style={{ position: "absolute", width: 880, height: 880, borderRadius: 880, border: `3px solid ${C.azul}33` }} />
      <div style={{ position: "absolute", width: 560, height: 560, borderRadius: 560, border: `3px solid ${C.azul}44` }} />
    </AbsoluteFill>
  );
};

// Superficie "3D" blanca como la impresora del anuncio.
export const caja3d = (r = 40): React.CSSProperties => ({
  background: "linear-gradient(180deg,#ffffff 0%,#eef2f7 70%,#dfe6ef 100%)",
  borderRadius: r,
  boxShadow: "0 40px 70px rgba(30,60,110,0.22), 0 8px 0 #cfd8e4, inset 0 2px 0 #fff",
});

export const Engrane: React.FC<{ x: number; y: number; color: string; tam?: number }> = ({ x, y, color, tam = 70 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={tam} height={tam} viewBox="0 0 100 100" style={{ position: "absolute", left: x, top: y, transform: `rotate(${f * 3}deg)` }}>
      {new Array(8).fill(0).map((_, i) => (
        <rect key={i} x={44} y={4} width={12} height={20} rx={3} fill={color} transform={`rotate(${i * 45} 50 50)`} />
      ))}
      <circle cx={50} cy={50} r={30} fill="none" stroke={color} strokeWidth={10} />
      <circle cx={50} cy={50} r={10} fill={color} />
    </svg>
  );
};

export const Palomita: React.FC<{ retraso: number; color?: string; tam?: number }> = ({ retraso, color = C.verde, tam = 110 }) => {
  const s = useEntrada(retraso, 9, 200);
  const f = useCurrentFrame();
  const dib = interpolate(f - retraso - 4, [0, 12], [60, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: tam, height: tam, borderRadius: tam, background: color, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${s})`, boxShadow: `0 14px 30px ${color}66` }}>
      <svg width={tam * 0.55} height={tam * 0.55} viewBox="0 0 60 60">
        <path d="M10 32 L25 46 L50 16" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={dib} />
      </svg>
    </div>
  );
};

// ---------- Ilustraciones ----------
export const Router: React.FC = () => {
  const f = useCurrentFrame();
  const s = useEntrada(0, 12, 120);
  return (
    <div style={{ position: "relative", width: 640, height: 470, transform: `scale(${s}) translateY(${Math.sin(f / 18) * 6}px)` }}>
      {/* ondas wifi */}
      {[0, 1, 2].map((i) => {
        const p = ((f + i * 12) % 36) / 36;
        return (
          <svg key={i} width={640} height={300} viewBox="0 0 640 300" style={{ position: "absolute", top: -60, left: 0, opacity: 0.9 - p * 0.9 }}>
            <path d={`M ${320 - 90 - i * 70} ${200 - i * 40} Q 320 ${110 - i * 70} ${320 + 90 + i * 70} ${200 - i * 40}`} fill="none" stroke={i % 2 ? C.azul : C.verde} strokeWidth={16} strokeLinecap="round" />
          </svg>
        );
      })}
      {/* antenas */}
      <div style={{ position: "absolute", left: 130, top: 120, width: 26, height: 170, borderRadius: 14, background: "linear-gradient(90deg,#d5dde8,#fff,#cfd8e4)", transform: "rotate(-12deg)", transformOrigin: "bottom" }} />
      <div style={{ position: "absolute", right: 130, top: 120, width: 26, height: 170, borderRadius: 14, background: "linear-gradient(90deg,#d5dde8,#fff,#cfd8e4)", transform: "rotate(12deg)", transformOrigin: "bottom" }} />
      {/* cuerpo */}
      <div style={{ position: "absolute", left: 40, top: 270, width: 560, height: 170, ...caja3d(46) }}>
        <div style={{ position: "absolute", left: 60, top: 70, display: "flex", gap: 34 }}>
          {[C.verde, C.verde, C.azul, C.verde, C.azul].map((c, i) => (
            <div key={i} style={{ width: 22, height: 22, borderRadius: 22, background: c, opacity: (Math.floor(f / (4 + i)) + i) % 3 ? 1 : 0.25, boxShadow: `0 0 18px ${c}` }} />
          ))}
        </div>
        <div style={{ position: "absolute", right: 50, top: 58, width: 140, height: 46, borderRadius: 14, background: C.tinta, display: "flex", alignItems: "center", padding: "0 18px", gap: 12 }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: C.verde }} />
          <div style={{ flex: 1, height: 10, borderRadius: 10, background: C.azul }} />
        </div>
      </div>
    </div>
  );
};

export const Navegador: React.FC<{ url: string }> = ({ url }) => {
  const f = useCurrentFrame();
  const s = useEntrada(0, 13, 120);
  const n = Math.floor(interpolate(f, [14, 14 + url.length * 2.2], [0, url.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const cursor = Math.floor(f / 8) % 2 === 0;
  const enter = interpolate(f, [14 + url.length * 2.2 + 6, 14 + url.length * 2.2 + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: 820, height: 500, ...caja3d(36), transform: `scale(${s}) rotate(${(1 - s) * -6}deg)`, overflow: "hidden", position: "relative" }}>
      <div style={{ height: 84, background: "linear-gradient(180deg,#f4f7fb,#e7edf5)", display: "flex", alignItems: "center", padding: "0 30px", gap: 16, borderBottom: "2px solid #dbe3ee" }}>
        {["#ff6b6b", "#ffc145", "#36d399"].map((c) => <div key={c} style={{ width: 22, height: 22, borderRadius: 22, background: c }} />)}
      </div>
      <div style={{ margin: "40px 40px 0", height: 96, borderRadius: 50, background: "#fff", border: `4px solid ${enter > 0 ? C.verde : C.azul}`, display: "flex", alignItems: "center", padding: "0 34px", boxShadow: `0 10px 30px ${C.azul}22` }}>
        <svg width={40} height={40} viewBox="0 0 40 40"><circle cx={17} cy={17} r={11} fill="none" stroke={C.gris} strokeWidth={4} /><path d="M26 26 L35 35" stroke={C.gris} strokeWidth={4} strokeLinecap="round" /></svg>
        <span style={{ marginLeft: 22, fontFamily: MONO, fontSize: 50, color: C.tinta }}>{url.slice(0, n)}</span>
        {cursor && enter === 0 ? <span style={{ width: 4, height: 52, background: C.azul, marginLeft: 4 }} /> : null}
      </div>
      <div style={{ margin: "44px 40px 0", display: "flex", flexDirection: "column", gap: 22, opacity: enter }}>
        <div style={{ width: "62%", height: 26, borderRadius: 14, background: `linear-gradient(90deg,${C.azul},${C.verde})` }} />
        <div style={{ width: "88%", height: 20, borderRadius: 12, background: "#d8e0ea" }} />
        <div style={{ width: "74%", height: 20, borderRadius: 12, background: "#d8e0ea" }} />
      </div>
    </div>
  );
};

export const Login: React.FC = () => {
  const f = useCurrentFrame();
  const s = useEntrada(0, 13, 120);
  const u = Math.floor(interpolate(f, [12, 30], [0, 5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const p = Math.floor(interpolate(f, [34, 54], [0, 8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const ok = f > 62;
  const campo = (contenido: React.ReactNode, activo: boolean) => (
    <div style={{ height: 96, borderRadius: 24, background: "#fff", border: `4px solid ${activo ? C.azul : "#dbe3ee"}`, display: "flex", alignItems: "center", padding: "0 30px", fontFamily: MONO, fontSize: 46, color: C.tinta }}>{contenido}</div>
  );
  return (
    <div style={{ position: "relative", width: 700, padding: "50px 56px", ...caja3d(40), transform: `scale(${s})`, display: "flex", flexDirection: "column", gap: 28 }}>
      <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 44, color: C.tinta }}>Iniciar sesión</div>
      {campo("admin".slice(0, u), f >= 12 && f < 34)}
      {campo("●".repeat(p), f >= 34 && f < 62)}
      <div style={{ height: 96, borderRadius: 50, background: ok ? C.verde : C.azul, color: "#fff", fontFamily: FUENTE, fontWeight: 800, fontSize: 42, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 14px 30px ${(ok ? C.verde : C.azul)}55`, transform: `scale(${ok ? 1 + 0.04 * Math.sin((f - 62) / 3) * Math.exp(-(f - 62) / 20) : 1})` }}>
        {ok ? "¡Listo!" : "Entrar"}
      </div>
      <div style={{ position: "absolute", right: -40, top: -40 }}>{ok ? <Palomita retraso={62} /> : null}</div>
    </div>
  );
};

const IconoDisp: React.FC<{ icono: string; color: string }> = ({ icono, color }) => {
  const p: Record<string, React.ReactNode> = {
    celular: <rect x={18} y={6} width={28} height={52} rx={6} fill="none" stroke={color} strokeWidth={6} />,
    laptop: <><rect x={10} y={12} width={44} height={30} rx={4} fill="none" stroke={color} strokeWidth={6} /><path d="M4 50 L60 50" stroke={color} strokeWidth={6} strokeLinecap="round" /></>,
    tv: <><rect x={6} y={10} width={52} height={36} rx={5} fill="none" stroke={color} strokeWidth={6} /><path d="M22 56 L42 56" stroke={color} strokeWidth={6} strokeLinecap="round" /></>,
    intruso: <><circle cx={32} cy={22} r={12} fill="none" stroke={color} strokeWidth={6} /><path d="M10 58 Q32 30 54 58" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" /><text x={32} y={28} textAnchor="middle" fontSize={16} fontWeight={900} fill={color} fontFamily={FUENTE}>?</text></>,
  };
  return <svg width={64} height={64} viewBox="0 0 64 64">{p[icono]}</svg>;
};

export const Dispositivos: React.FC<{ items: { nombre: string; icono: "celular" | "laptop" | "tv" | "intruso" }[] }> = ({ items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 800, display: "flex", flexDirection: "column", gap: 18 }}>
      {items.map((it, i) => {
        const s = useEntrada(i * 9, 13, 150);
        const intr = it.icono === "intruso";
        const alerta = intr && f > i * 9 + 22;
        const sacude = alerta ? Math.sin(f * 1.3) * 6 * Math.exp(-(f - i * 9 - 22) / 25) : 0;
        const col = intr ? C.rojo : i % 2 ? C.azul : C.verde;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 30, padding: "18px 34px", ...caja3d(30), border: alerta ? `4px solid ${C.rojo}` : "4px solid transparent", transform: `translateX(${(1 - s) * 400 + sacude}px)`, opacity: s }}>
            <div style={{ width: 84, height: 84, borderRadius: 24, background: `${col}1f`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IconoDisp icono={it.icono} color={col} />
            </div>
            <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 46, color: intr ? C.rojo : C.tinta, flex: 1 }}>{it.nombre}</div>
            {intr ? (
              <div style={{ padding: "10px 22px", borderRadius: 30, background: C.rojo, color: "#fff", fontFamily: FUENTE, fontWeight: 800, fontSize: 30, opacity: alerta ? 1 : 0 }}>¡Ojo!</div>
            ) : (
              <div style={{ width: 22, height: 22, borderRadius: 22, background: C.verde }} />
            )}
          </div>
        );
      })}
    </div>
  );
};

// Tarjeta brillante con degradado (como la del precio $600).
export const TarjetaBrillo: React.FC<{ arriba: string; grande: string; abajo: string; icono?: string }> = ({ arriba, grande, abajo, icono }) => {
  const f = useCurrentFrame();
  const s = useEntrada(4, 10, 120);
  const brillo = interpolate(f, [20, 50], [-60, 160], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
  return (
    <div style={{ position: "relative", width: 900, padding: "60px 40px 56px", borderRadius: 54, background: `linear-gradient(115deg,${C.verde} 0%,#13a3a0 45%,${C.azul} 100%)`, boxShadow: `0 50px 90px ${C.azul}55, 0 0 0 4px #ffffff55 inset`, transform: `scale(${s}) rotate(${-3 + (1 - s) * -10}deg)`, overflow: "hidden", textAlign: "center", color: "#fff" }}>
      <div style={{ position: "absolute", top: -200, bottom: -200, width: 140, left: `${brillo}%`, background: "linear-gradient(90deg,transparent,#ffffffaa,transparent)", transform: "rotate(18deg)" }} />
      {icono === "candado" ? (
        <svg width={120} height={120} viewBox="0 0 120 120" style={{ marginBottom: 6 }}>
          <rect x={22} y={54} width={76} height={56} rx={14} fill="#fff" />
          <path d="M38 56 L38 40 Q38 16 60 16 Q82 16 82 40 L82 56" fill="none" stroke="#fff" strokeWidth={12} />
          <circle cx={60} cy={80} r={8} fill={C.azul} />
        </svg>
      ) : null}
      <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 40, letterSpacing: 8 }}>{arriba.toUpperCase()}</div>
      <div style={{ fontFamily: FUENTE, fontWeight: 900, fontSize: 104, lineHeight: 1.02, letterSpacing: -3, margin: "14px 0", textShadow: "0 8px 0 rgba(0,0,0,0.12)" }}>{grande}</div>
      <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 40, letterSpacing: 2 }}>{abajo}</div>
    </div>
  );
};

export const NumeroPaso: React.FC<{ n: number }> = ({ n }) => {
  const s = useEntrada(0, 9, 200);
  return (
    <div style={{ width: 96, height: 96, borderRadius: 96, background: `linear-gradient(135deg,${C.verde},${C.azul})`, color: "#fff", fontFamily: FUENTE, fontWeight: 900, fontSize: 52, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${s})`, boxShadow: `0 14px 30px ${C.azul}44` }}>
      {n}
    </div>
  );
};

// ---------- Ilustraciones para historias ----------
// Piedra tallada con números mayas: punto = 1, barra = 5, caracol = 0.
const NumMaya: React.FC<{ valor: number; color: string }> = ({ valor, color }) => {
  if (valor === 0)
    return (
      <svg width={150} height={90} viewBox="0 0 150 90">
        <ellipse cx={75} cy={45} rx={66} ry={36} fill="none" stroke={color} strokeWidth={9} />
        <path d="M20 45 Q50 20 75 45 Q100 70 130 45" fill="none" stroke={color} strokeWidth={7} />
        <path d="M45 30 L45 60 M75 22 L75 68 M105 30 L105 60" stroke={color} strokeWidth={5} />
      </svg>
    );
  const barras = Math.floor(valor / 5);
  const puntos = valor % 5;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ display: "flex", gap: 14, height: 34 }}>{new Array(puntos).fill(0).map((_, i) => <div key={i} style={{ width: 30, height: 30, borderRadius: 30, background: color }} />)}</div>
      {new Array(barras).fill(0).map((_, i) => <div key={i} style={{ width: 150, height: 26, borderRadius: 13, background: color }} />)}
    </div>
  );
};

export const TablaMaya: React.FC = () => {
  const f = useCurrentFrame();
  const s = useEntrada(0, 13, 120);
  const nums = [0, 1, 5, 7, 13];
  return (
    <div style={{ position: "relative", width: 820, padding: "46px 40px", borderRadius: 44, background: "linear-gradient(160deg,#e9dcc3 0%,#d6c19b 60%,#c4aa7c 100%)", boxShadow: "0 40px 70px rgba(90,60,20,0.30), 0 8px 0 #b39667, inset 0 3px 0 #f6ecd8", transform: `scale(${s})`, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "26px 30px" }}>
      {nums.map((n, i) => {
        const e = useEntrada(8 + i * 7, 11, 170);
        const cero = n === 0;
        return (
          <div key={i} style={{ width: 210, height: 200, borderRadius: 28, background: cero ? "#fff7e6" : "#efe3ca", border: cero ? `5px solid ${C.verde}` : "5px solid #c9b48a", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, transform: `scale(${e}) rotate(${cero ? Math.sin(f / 10) * 3 : 0}deg)`, boxShadow: cero ? `0 0 40px ${C.verde}66` : "none" }}>
            <div style={{ height: 120, display: "flex", alignItems: "center" }}><NumMaya valor={n} color={cero ? C.verde : "#6b4f2a"} /></div>
            <div style={{ fontFamily: FUENTE, fontWeight: 900, fontSize: 40, color: cero ? C.verde : "#6b4f2a" }}>{n}</div>
          </div>
        );
      })}
    </div>
  );
};

// Calendario circular de piedra que gira.
export const CalendarioPiedra: React.FC = () => {
  const f = useCurrentFrame();
  const s = useEntrada(0, 13, 110);
  return (
    <div style={{ transform: `scale(${s})`, position: "relative", width: 520, height: 520 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 520, background: "radial-gradient(circle at 35% 30%,#efe2c6,#cdb487 70%,#b29364)", boxShadow: "0 40px 70px rgba(90,60,20,0.32), inset 0 4px 0 #f8eedb" }} />
      <svg width={520} height={520} viewBox="0 0 520 520" style={{ position: "absolute", transform: `rotate(${f * 0.8}deg)` }}>
        {new Array(20).fill(0).map((_, i) => (
          <g key={i} transform={`rotate(${i * 18} 260 260)`}>
            <rect x={248} y={30} width={24} height={46} rx={6} fill="#8a6a3c" opacity={0.75} />
          </g>
        ))}
        <circle cx={260} cy={260} r={170} fill="none" stroke="#8a6a3c" strokeWidth={8} strokeDasharray="20 14" />
      </svg>
      <svg width={520} height={520} viewBox="0 0 520 520" style={{ position: "absolute", transform: `rotate(${-f * 1.4}deg)` }}>
        {new Array(13).fill(0).map((_, i) => (
          <circle key={i} cx={260 + Math.cos((i / 13) * Math.PI * 2) * 125} cy={260 + Math.sin((i / 13) * Math.PI * 2) * 125} r={13} fill="#6b4f2a" />
        ))}
      </svg>
      <div style={{ position: "absolute", left: 190, top: 190, width: 140, height: 140, borderRadius: 140, background: "#fff7e6", border: `6px solid ${C.verde}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <NumMaya valor={0} color={C.verde} />
      </div>
    </div>
  );
};

// Laptop con lluvia de ceros y unos.
export const Binario: React.FC = () => {
  const f = useCurrentFrame();
  const s = useEntrada(0, 13, 120);
  const cols = 10;
  return (
    <div style={{ transform: `scale(${s})`, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 720, height: 450, borderRadius: 30, background: "#0f2137", padding: 22, boxShadow: "0 40px 70px rgba(30,60,110,0.30), 0 0 0 10px #dfe6ef" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 16, overflow: "hidden", position: "relative", background: "linear-gradient(180deg,#10284a,#0b1a30)" }}>
          {new Array(cols).fill(0).map((_, c) => (
            <div key={c} style={{ position: "absolute", left: 18 + c * 66, top: ((f * (5 + (c % 4))) % 520) - 520, fontFamily: MONO, fontSize: 46, lineHeight: 1.05, color: c % 2 ? C.verde : "#5fa8ff", textShadow: "0 0 14px currentColor", whiteSpace: "pre" }}>
              {new Array(20).fill(0).map((_, k) => (random(`b${c}-${k}`) > 0.5 ? "1" : "0")).join("\n")}
            </div>
          ))}
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ padding: "18px 40px", borderRadius: 24, background: "#ffffffee", fontFamily: MONO, fontSize: 80, color: C.tinta, boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
              <span style={{ color: C.verde }}>0</span> <span style={{ color: C.azul }}>1</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ width: 860, height: 34, borderRadius: "0 0 30px 30px", ...caja3d(20), marginTop: -4 }} />
    </div>
  );
};

// Etiqueta de año (estilo "chip").
export const Anio: React.FC<{ texto: string }> = ({ texto }) => {
  const s = useEntrada(2, 11, 170);
  return (
    <div style={{ padding: "12px 34px", borderRadius: 40, background: "#fff", border: `4px solid ${C.verde}`, color: C.tinta, fontFamily: FUENTE, fontWeight: 900, fontSize: 40, letterSpacing: 2, transform: `scale(${s})`, boxShadow: `0 10px 26px ${C.verde}33` }}>
      {texto}
    </div>
  );
};

// ---------- Ilustraciones genéricas ----------
export const TeclaClara: React.FC<{ k: string; retraso: number }> = ({ k, retraso }) => {
  const f = useCurrentFrame();
  const s = useEntrada(retraso, 10, 180);
  const press = interpolate(f - retraso, [20, 24, 32], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ minWidth: 170, height: 170, padding: "0 34px", borderRadius: 34, background: "linear-gradient(180deg,#ffffff,#e6ecf4)", boxShadow: `0 ${14 - press * 10}px 0 #c3cede, 0 30px 50px rgba(30,60,110,0.22)${press > 0.1 ? `, 0 0 60px ${C.verde}` : ""}`, transform: `translateY(${press * 10}px) scale(${s})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FUENTE, fontWeight: 900, fontSize: k.length > 4 ? 52 : 70, color: press > 0.1 ? C.verde : C.tinta }}>
      {k}
    </div>
  );
};

export const Teclas: React.FC<{ teclas: string[] }> = ({ teclas }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 22, flexWrap: "wrap", justifyContent: "center", maxWidth: 960 }}>
    {teclas.map((k, i) => (
      <React.Fragment key={i}>
        {i > 0 ? <div style={{ fontFamily: FUENTE, fontWeight: 900, fontSize: 70, color: C.azul }}>+</div> : null}
        <TeclaClara k={k} retraso={i * 7} />
      </React.Fragment>
    ))}
  </div>
);

// Ruta de menús: cada paso se ilumina en orden.
export const Ruta: React.FC<{ pasos: string[] }> = ({ pasos }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 820, display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
      {pasos.map((p, i) => {
        const s = useEntrada(i * 10, 13, 150);
        const activo = f > i * 10 + 10;
        const ultimo = i === pasos.length - 1;
        return (
          <React.Fragment key={i}>
            {i > 0 ? <svg width={40} height={30} viewBox="0 0 40 30" style={{ opacity: s }}><path d="M8 6 L20 22 L32 6" fill="none" stroke={C.azul} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
            <div style={{ width: "100%", padding: "24px 36px", ...caja3d(28), border: `4px solid ${activo && ultimo ? C.verde : activo ? `${C.azul}66` : "transparent"}`, transform: `scale(${0.85 + s * 0.15})`, opacity: s, fontFamily: FUENTE, fontWeight: 800, fontSize: 44, color: ultimo ? C.verde : C.tinta, textAlign: "center" }}>
              {p}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// Fichas con emoji (1 a 3), con flechas entre ellas si "flechas".
export const Emojis: React.FC<{ emojis: string[]; flechas?: boolean; etiquetas?: string[] }> = ({ emojis, flechas, etiquetas }) => {
  const f = useCurrentFrame();
  const tam = emojis.length === 1 ? 420 : emojis.length === 2 ? 300 : 240;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
      {emojis.map((e, i) => {
        const s = useEntrada(i * 9, 11, 150);
        return (
          <React.Fragment key={i}>
            {i > 0 && flechas ? (
              <svg width={70} height={60} viewBox="0 0 70 60" style={{ opacity: s }}><path d="M6 30 L56 30 M38 12 L58 30 L38 48" fill="none" stroke={C.azul} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></svg>
            ) : null}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
              <div style={{ width: tam, height: tam, ...caja3d(tam * 0.2), display: "flex", alignItems: "center", justifyContent: "center", fontSize: tam * 0.55, fontFamily: FUENTE, fontWeight: 900, color: C.azul, transform: `scale(${s}) translateY(${Math.sin(f / 16 + i) * 8}px)` }}>{e}</div>
              {etiquetas?.[i] ? <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 36, color: C.gris, opacity: s }}>{etiquetas[i]}</div> : null}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// Lista de fichas con emoji; "alerta" la marca en rojo y la sacude.
export const Lista: React.FC<{ items: { emoji: string; texto: string; alerta?: boolean }[] }> = ({ items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 820, display: "flex", flexDirection: "column", gap: 18 }}>
      {items.map((it, i) => {
        const s = useEntrada(i * 9, 13, 150);
        const al = it.alerta && f > i * 9 + 20;
        const sac = al ? Math.sin(f * 1.3) * 6 * Math.exp(-(f - i * 9 - 20) / 25) : 0;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 28, padding: "18px 32px", ...caja3d(30), border: al ? `4px solid ${C.rojo}` : "4px solid transparent", transform: `translateX(${(1 - s) * 400 + sac}px)`, opacity: s }}>
            <div style={{ width: 84, height: 84, borderRadius: 24, background: it.alerta ? `${C.rojo}1f` : `${C.verde}1f`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50 }}>{it.emoji}</div>
            <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 42, color: it.alerta ? C.rojo : C.tinta, flex: 1, lineHeight: 1.15 }}>{it.texto}</div>
          </div>
        );
      })}
    </div>
  );
};

// Terminal clara donde se escribe un comando.
export const Comando: React.FC<{ texto: string }> = ({ texto }) => {
  const f = useCurrentFrame();
  const s = useEntrada(0, 13, 120);
  const n = Math.floor(interpolate(f, [12, 12 + texto.length * 1.6], [0, texto.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <div style={{ width: 900, ...caja3d(34), overflow: "hidden", transform: `scale(${s})` }}>
      <div style={{ height: 70, background: "linear-gradient(180deg,#f4f7fb,#e7edf5)", display: "flex", alignItems: "center", padding: "0 28px", gap: 14 }}>
        {["#ff6b6b", "#ffc145", "#36d399"].map((c) => <div key={c} style={{ width: 20, height: 20, borderRadius: 20, background: c }} />)}
      </div>
      <div style={{ background: C.tinta, padding: "44px 40px", minHeight: 200, fontFamily: MONO, fontSize: 44, color: "#e8f1ff", lineHeight: 1.3, overflowWrap: "anywhere" }}>
        <span style={{ color: C.verde }}>&gt; </span>{texto.slice(0, n)}
        <span style={{ display: "inline-block", width: 22, height: 46, background: C.verde, marginLeft: 4, verticalAlign: "middle", opacity: Math.floor(f / 8) % 2 }} />
      </div>
    </div>
  );
};

// Número grande que cuenta hasta su valor.
export const NumeroGrande: React.FC<{ valor: number; prefijo?: string; sufijo?: string; texto?: string }> = ({ valor, prefijo = "", sufijo = "", texto }) => {
  const f = useCurrentFrame();
  const s = useEntrada(0, 12, 140);
  const v = Math.round(interpolate(f, [6, 40], [0, valor], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
  return (
    <div style={{ padding: "50px 70px", ...caja3d(50), transform: `scale(${s})`, textAlign: "center" }}>
      <div style={{ fontFamily: FUENTE, fontWeight: 900, fontSize: Math.min(170, 1500 / Math.max(1, (prefijo + valor.toLocaleString("es-MX") + sufijo).length)), letterSpacing: -6, lineHeight: 1, background: `linear-gradient(115deg,${C.verde},${C.azul})`, WebkitBackgroundClip: "text", color: "transparent" }}>
        {prefijo}{v.toLocaleString("es-MX")}{sufijo}
      </div>
      {texto ? <div style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 42, color: C.gris, marginTop: 10 }}>{texto}</div> : null}
    </div>
  );
};
