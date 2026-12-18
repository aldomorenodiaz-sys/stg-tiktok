// Plantilla "Claro": estilo del anuncio de servicio de impresora (fondo claro, ilustraciones 3D, tarjeta brillante).
export type Ilustracion =
  | { tipo: "router" }
  | { tipo: "navegador"; url: string }
  | { tipo: "login" }
  | { tipo: "dispositivos"; items: { nombre: string; icono: "celular" | "laptop" | "tv" | "intruso" }[] }
  | { tipo: "laptop"; pantalla?: string }
  | { tipo: "celular"; pantalla?: string }
  | { tipo: "teclas"; teclas: string[] }
  | { tipo: "ruta"; pasos: string[] }
  | { tipo: "emojis"; emojis: string[]; flechas?: boolean; etiquetas?: string[] }
  | { tipo: "lista"; items: { emoji: string; texto: string; alerta?: boolean }[] }
  | { tipo: "comando"; texto: string }
  | { tipo: "numero"; valor: number; prefijo?: string; sufijo?: string; texto?: string }
  | { tipo: "tablaMaya" }
  | { tipo: "calendario" }
  | { tipo: "binario" }
  | { tipo: "ninguna" };

export type EscenaClaro =
  | { tipo: "gancho"; etiqueta: string; titulo: string; sub?: string }
  | { tipo: "paso"; n: number; titulo: string; sub?: string; ilustracion: Ilustracion }
  | { tipo: "capitulo"; anio: string; titulo: string; sub?: string; ilustracion: Ilustracion }
  | { tipo: "tarjeta"; arriba: string; grande: string; abajo: string; icono?: "candado" | "check" | "rayo" }
  | { tipo: "cierre"; titulo: string; boton: string };

export type VideoClaro = {
  id: string;
  categoria: "tip" | "sabias" | "historia";
  dia?: string;
  musica: { estilo: string; semilla: number };
  escenas: EscenaClaro[];
  descripcion: string;
  hashtags: string[];
};
