export type Tema = {
  fondoA: string;
  fondoB: string;
  acento: string;
  acento2: string;
};

export type Teclas = { win?: string[]; mac?: string[]; android?: string[] };

export type Escena =
  | { tipo: "gancho"; etiqueta: string; titulo: string; sub?: string; icono: string }
  | { tipo: "paso"; n: number; titulo: string; teclas?: Teclas; ruta?: string[]; codigo?: string; detalle?: string }
  | { tipo: "dato"; n: number; titulo: string; detalle?: string; grande?: string }
  | { tipo: "cierre"; titulo: string; sub: string };

export type Video = {
  id: string;
  categoria: "tip" | "sabias";
  tema: Tema;
  escenas: Escena[];
  descripcion: string;
  hashtags: string[];
};
