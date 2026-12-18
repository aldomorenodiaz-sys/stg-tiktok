import { VideoClaro } from "./tipos";

// Lote "Claro" 1 — estilo del anuncio de impresora, música distinta en cada video.
export const LOTE_CLARO_1: VideoClaro[] = [
  {
    id: "claro-wifi-intrusos",
    categoria: "tip",
    dia: "2026-12-21",
    musica: { estilo: "house", semilla: 101 },
    escenas: [
      { tipo: "gancho", etiqueta: "WIFI", titulo: "¿Alguien te está *robando* el _WiFi_?", sub: "Revísalo en 1 minuto 👇" },
      { tipo: "paso", n: 1, titulo: "Escribe la _IP del módem_ en el navegador", sub: "Suele ser 192.168.1.254 o 192.168.1.1", ilustracion: { tipo: "navegador", url: "192.168.1.254" } },
      { tipo: "paso", n: 2, titulo: "Entra con el *usuario y clave*", sub: "Vienen en la _etiqueta_ del módem", ilustracion: { tipo: "login" } },
      {
        tipo: "paso",
        n: 3,
        titulo: "Busca _Dispositivos conectados_",
        sub: "¿Hay uno que *no reconoces*?",
        ilustracion: {
          tipo: "dispositivos",
          items: [
            { nombre: "Mi celular", icono: "celular" },
            { nombre: "Laptop", icono: "laptop" },
            { nombre: "Smart TV", icono: "tv" },
            { nombre: "Desconocido", icono: "intruso" },
          ],
        },
      },
      { tipo: "tarjeta", arriba: "Si hay un intruso", grande: "Cambia tu contraseña", abajo: "Y usa seguridad WPA2 o WPA3", icono: "candado" },
      { tipo: "cierre", titulo: "*Guárdalo* y compártelo con tu _familia_", boton: "Sigue para más tips" },
    ],
    descripcion: "¿Alguien te está robando el WiFi? 📶 Revisa los dispositivos conectados a tu módem en 1 minuto y cambia la contraseña si ves un intruso.",
    hashtags: ["parati", "fyp", "wifi", "internet", "trucosdetecnologia", "tecnologia", "mexico"],
  },

  {
    id: "historia-cero-maya",
    categoria: "historia",
    dia: "2026-12-21",
    musica: { estilo: "synthwave", semilla: 202 },
    escenas: [
      { tipo: "gancho", etiqueta: "HISTORIA", titulo: "Los mayas usaban el _cero_ siglos *antes que Europa*", sub: "Y hoy tu celular no funciona sin él 🌿" },
      { tipo: "capitulo", anio: "HACE +1,600 AÑOS", titulo: "Los mayas inventaron un *símbolo* para la _nada_", sub: "Un caracol que valía *cero*", ilustracion: { tipo: "tablaMaya" } },
      { tipo: "capitulo", anio: "CALENDARIOS", titulo: "Con él contaban fechas de _miles de años_", sub: "Sin el cero, los números grandes *no cuadraban*", ilustracion: { tipo: "calendario" } },
      { tipo: "capitulo", anio: "HOY", titulo: "Tu computadora piensa solo con _0_ y *1*", sub: "Fotos, música y mensajes: todo son _ceros y unos_", ilustracion: { tipo: "binario" } },
      { tipo: "tarjeta", arriba: "Hoy el cero es", grande: "La mitad del idioma digital", abajo: "Y los mayas ya lo usaban" },
      { tipo: "cierre", titulo: "¿Lo sabías? *Compártelo* con alguien _curioso_", boton: "Sigue para más historias" },
    ],
    descripcion: "Los mayas usaban su propio símbolo para el cero hace más de 1,600 años, siglos antes que Europa 🌿 Hoy todo lo digital funciona con ceros y unos. ¿Lo sabías?",
    hashtags: ["parati", "fyp", "historia", "mayas", "sabiasque", "tecnologia", "mexico"],
  },
];
