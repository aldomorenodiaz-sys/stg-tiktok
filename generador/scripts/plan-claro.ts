import { LOTE_CLARO_1 } from "../src/claro/lote-claro-1";
import { HISTORIAS_2, TIPS_2 } from "../src/claro/lote-claro-2";
const durE = (e: any) => (e.tipo === "gancho" ? 100 : e.tipo === "paso" || e.tipo === "capitulo" ? 128 : e.tipo === "tarjeta" ? 115 : 95);
const durVideoClaro = (v: any) => v.escenas.reduce((a: number, e: any) => a + durE(e), 0) - 14 * (v.escenas.length - 1);
const H = [LOTE_CLARO_1[1], ...HISTORIAS_2];
const Tp = [LOTE_CLARO_1[0], ...TIPS_2];
const dias = ["2026-12-21", "2026-12-22", "2026-12-23"];
const plan: any[] = [];
let h = 0, t = 0;
dias.forEach((dia) => {
  for (let s = 0; s < 12; s++) {
    const v = s % 2 === 0 ? H[h++] : Tp[t++];
    plan.push({ id: v.id, dia, hora: `${10 + s}:30`, frames: durVideoClaro(v), estilo: v.musica.estilo, semilla: v.musica.semilla, texto: `${v.descripcion} ${v.hashtags.map((x) => "#" + x).join(" ")}` });
  }
});
console.log(JSON.stringify(plan, null, 1));
