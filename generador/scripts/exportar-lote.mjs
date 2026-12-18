// Genera videos/<dia>/publicacion.json para cada día de un lote (archivo con campo dia).
import fs from "node:fs";
const archivo = process.argv[2] ?? "src/lote-semana-51.ts";
const src = fs.readFileSync(new URL(`../${archivo}`, import.meta.url), "utf8");
const bloques = src.split(/\n  \{\n    dia: /).slice(1);
const porDia = {};
const horas = ["10:30", "11:30", "12:30", "13:30", "14:30", "15:30", "16:30", "17:30", "18:30", "19:30", "20:30", "21:30"];
for (const b of bloques) {
  const dia = b.match(/^"([^"]+)"/)[1];
  const id = b.match(/id: "([^"]+)"/)[1];
  const desc = b.match(/descripcion: "([^"]+)"/)[1];
  const nicho = [...b.match(/hashtags: \[([^\]]+)\]/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  // Fórmula: 2 virales + 3 de nicho + tecnologia + regional
  const tags = ["parati", "fyp", ...nicho.filter((t) => t !== "tecnologia").slice(0, 3), "tecnologia", "mexico"].filter((t, i, a) => a.indexOf(t) === i);
  (porDia[dia] ??= []).push({ id, archivo: `${id}.mp4`, descripcion: desc, hashtags: tags, texto: `${desc} ${tags.map((t) => "#" + t).join(" ")}` });
}
for (const [dia, lista] of Object.entries(porDia)) {
  lista.forEach((v, i) => (v.hora = horas[i]));
  fs.mkdirSync(new URL(`../../videos/${dia}/`, import.meta.url), { recursive: true });
  fs.writeFileSync(new URL(`../../videos/${dia}/publicacion.json`, import.meta.url), JSON.stringify(lista, null, 2));
  console.log(dia, lista.length);
}
