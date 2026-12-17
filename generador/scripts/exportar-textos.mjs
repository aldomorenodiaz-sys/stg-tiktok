// Genera videos/<fecha>/publicacion.json con la descripción + hashtags de cada video.
import fs from "node:fs";
const fecha = process.argv[2];
const src = fs.readFileSync(new URL("../src/videos.ts", import.meta.url), "utf8");
const bloques = src.split(/\n  \{\n    id: /).slice(1);
const out = bloques.map((b) => {
  const id = b.match(/^"([^"]+)"/)[1];
  const desc = b.match(/descripcion:\s*\n?\s*"([^"]+)"/)[1];
  const nicho = [...b.match(/hashtags: \[([^\]]+)\]/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  // Fórmula: 2 virales + 3 de nicho + 1 regional
  const tags = ["parati", "fyp", ...nicho.filter((t) => t !== "tecnologia").slice(0, 3), "tecnologia", "mexico"].filter((t, i, a) => a.indexOf(t) === i);
  return { id, archivo: `${id}.mp4`, descripcion: desc, hashtags: tags, texto: `${desc} ${tags.map((t) => "#" + t).join(" ")}` };
});
fs.writeFileSync(new URL(`../../videos/${fecha}/publicacion.json`, import.meta.url), JSON.stringify(out, null, 2));
console.log(out.length, "videos");
