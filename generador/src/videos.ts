import { Tema, Video } from "./types";

// *palabra* = resaltado con el color de acento.
const T: Record<string, Tema> = {
  azul: { fondoA: "#050b2e", fondoB: "#0b3bd1", acento: "#ffd23f", acento2: "#3df5ff" },
  morado: { fondoA: "#12041f", fondoB: "#6a1bd1", acento: "#ff4fd8", acento2: "#b7ff3d" },
  verde: { fondoA: "#021a14", fondoB: "#0a8a5e", acento: "#c6ff3d", acento2: "#ffffff" },
  naranja: { fondoA: "#1f0a02", fondoB: "#d1530b", acento: "#ffe03d", acento2: "#3dd9ff" },
  coral: { fondoA: "#1f0207", fondoB: "#c41e45", acento: "#ffd23f", acento2: "#7df9ff" },
  cian: { fondoA: "#021a1f", fondoB: "#0a7a9e", acento: "#ffef3d", acento2: "#ff7ad9" },
  noche: { fondoA: "#07070c", fondoB: "#2b2f45", acento: "#3dff9e", acento2: "#ffd23f" },
};

const CIERRE_TIP = { tipo: "cierre" as const, titulo: "*Guárdalo* para cuando lo necesites", sub: "Sígueme: un truco nuevo cada día" };
const CIERRE_DATO = { tipo: "cierre" as const, titulo: "¿Lo *sabías*?", sub: "Sígueme para más datos de tecnología" };

export const VIDEOS: Video[] = [
  {
    id: "tip-wifi-clave",
    categoria: "tip",
    tema: T.azul,
    escenas: [
      { tipo: "gancho", etiqueta: "TRUCO", titulo: "¿Olvidaste la clave de tu *Wi-Fi*?", sub: "Tu PC con Windows ya la sabe", icono: "wifi" },
      { tipo: "paso", n: 1, titulo: "Abre *Configuración*", teclas: { win: ["Win", "I"] }, detalle: "Luego entra a Red e Internet → Wi-Fi" },
      { tipo: "paso", n: 2, titulo: "Administrar *redes conocidas*", ruta: ["Wi-Fi", "Redes conocidas", "Tu red"], detalle: "Elige la red de tu casa" },
      { tipo: "paso", n: 3, titulo: "Ver la *clave de seguridad*", detalle: "Presiona «Ver» y ahí aparece la contraseña (Windows 11)" },
      { tipo: "paso", n: 4, titulo: "¿Windows 10? Usa *CMD*", codigo: 'netsh wlan show profile name="TuRed" key=clear', detalle: "Búscala en «Contenido de la clave»" },
      CIERRE_TIP,
    ],
    descripcion:
      "Cómo ver la contraseña del Wi-Fi guardada en tu PC con Windows 11 y Windows 10 🔑 Sin instalar nada. Guárdalo para cuando las visitas te la pidan.",
    hashtags: ["wifi", "windows11", "trucosdepc", "tecnologia", "aprendeentiktok"],
  },
  {
    id: "tip-captura-pantalla",
    categoria: "tip",
    tema: T.morado,
    escenas: [
      { tipo: "gancho", etiqueta: "ATAJO", titulo: "Deja de tomarle *foto* a tu pantalla", sub: "Haz capturas de solo una parte", icono: "recorte" },
      { tipo: "paso", n: 1, titulo: "Recorte de *pantalla*", teclas: { win: ["Win", "Shift", "S"], mac: ["⌘", "Shift", "4"] }, detalle: "Arrastra para elegir la zona" },
      { tipo: "paso", n: 2, titulo: "Se copia *sola*", teclas: { win: ["Ctrl", "V"], mac: ["⌘", "V"] }, detalle: "Pégala directo en WhatsApp, Word o correo" },
      { tipo: "paso", n: 3, titulo: "Solo una *ventana*", teclas: { mac: ["⌘", "Shift", "4", "Espacio"] }, detalle: "En Windows, elige «Ventana» en la barra de recorte" },
      CIERRE_TIP,
    ],
    descripcion:
      "Cómo hacer captura de pantalla de solo una parte en Windows y Mac ✂️ Atajos de teclado que te ahorran tiempo en la escuela y el trabajo.",
    hashtags: ["capturadepantalla", "atajosdeteclado", "windows", "mac", "trucosdepc"],
  },
  {
    id: "tip-pestana-cerrada",
    categoria: "tip",
    tema: T.verde,
    escenas: [
      { tipo: "gancho", etiqueta: "ATAJO", titulo: "¿Cerraste una *pestaña* sin querer?", sub: "Recupérala en 1 segundo", icono: "pestana" },
      { tipo: "paso", n: 1, titulo: "Reabrir la *pestaña*", teclas: { win: ["Ctrl", "Shift", "T"], mac: ["⌘", "Shift", "T"] }, detalle: "Funciona en Chrome, Edge y Firefox" },
      { tipo: "paso", n: 2, titulo: "Repítelo para *más*", detalle: "Cada vez que lo presionas abre la anterior que cerraste" },
      { tipo: "paso", n: 3, titulo: "¿Fue hace días? *Historial*", teclas: { win: ["Ctrl", "H"], mac: ["⌘", "Y"] }, detalle: "Ahí están todas las páginas que visitaste" },
      CIERRE_TIP,
    ],
    descripcion:
      "Cómo recuperar una pestaña que cerraste sin querer en Chrome, Edge o Firefox 🔄 El atajo que salva tu tarea.",
    hashtags: ["chrome", "atajosdeteclado", "trucosdepc", "tecnologia"],
  },
  {
    id: "tip-historial-portapapeles",
    categoria: "tip",
    tema: T.naranja,
    escenas: [
      { tipo: "gancho", etiqueta: "TRUCO", titulo: "Windows *recuerda* todo lo que copias", sub: "Y casi nadie lo usa", icono: "portapapeles" },
      { tipo: "paso", n: 1, titulo: "Abre el *historial*", teclas: { win: ["Win", "V"] }, detalle: "La primera vez presiona «Activar»" },
      { tipo: "paso", n: 2, titulo: "Copia *varias* cosas", teclas: { win: ["Ctrl", "C"] }, detalle: "Textos, links e imágenes se van guardando" },
      { tipo: "paso", n: 3, titulo: "Pega la que *quieras*", detalle: "Abre Win + V y da clic en la que necesitas" },
      { tipo: "paso", n: 4, titulo: "*Fija* lo que más usas", detalle: "Con el pin 📌 se queda aunque apagues la PC" },
      CIERRE_TIP,
    ],
    descripcion:
      "El historial del portapapeles de Windows: copia varias cosas y pega la que quieras con Win + V 📋 Ideal para trabajos y tareas.",
    hashtags: ["windows", "windows11", "trucosdepc", "productividad", "atajosdeteclado"],
  },
  {
    id: "tip-liberar-espacio",
    categoria: "tip",
    tema: T.coral,
    escenas: [
      { tipo: "gancho", etiqueta: "PC LENTA", titulo: "Tu disco está *lleno* de basura", sub: "Libera espacio sin borrar lo importante", icono: "escoba" },
      { tipo: "paso", n: 1, titulo: "Entra a *Almacenamiento*", ruta: ["Configuración", "Sistema", "Almacenamiento"] },
      { tipo: "paso", n: 2, titulo: "*Recomendaciones* de limpieza", detalle: "Windows te dice qué puedes borrar sin riesgo" },
      { tipo: "paso", n: 3, titulo: "Borra los *temporales*", teclas: { win: ["Win", "R"] }, codigo: "%temp%", detalle: "Selecciona todo y bórralo; lo que esté en uso, omítelo" },
      { tipo: "paso", n: 4, titulo: "Activa el *Sensor*", detalle: "«Sensor de almacenamiento» limpia solo cada cierto tiempo" },
      CIERRE_TIP,
    ],
    descripcion:
      "Cómo liberar espacio en Windows sin borrar tus archivos 🧹 Archivos temporales, recomendaciones de limpieza y Sensor de almacenamiento.",
    hashtags: ["pclenta", "windows", "trucosdepc", "soportetecnico", "tecnologia"],
  },
  {
    id: "tip-android-rapido",
    categoria: "tip",
    tema: T.cian,
    escenas: [
      { tipo: "gancho", etiqueta: "ANDROID", titulo: "Haz que tu celular se sienta *más rápido*", sub: "Un ajuste oculto", icono: "celular" },
      { tipo: "paso", n: 1, titulo: "Activa el *modo desarrollador*", ruta: ["Ajustes", "Acerca del teléfono"], detalle: "Toca 7 veces «Número de compilación»" },
      { tipo: "paso", n: 2, titulo: "Abre *Opciones de desarrollador*", detalle: "Aparece en Ajustes → Sistema (según tu marca)" },
      { tipo: "paso", n: 3, titulo: "Baja las *animaciones* a 0.5x", detalle: "Ventana, transición y duración del animador" },
      { tipo: "paso", n: 4, titulo: "No toques *lo demás*", detalle: "Solo cambia esas tres opciones; se puede regresar a 1x" },
      CIERRE_TIP,
    ],
    descripcion:
      "Truco para que tu celular Android se sienta más rápido ⚡ Ajusta la escala de animaciones en Opciones de desarrollador (se puede regresar cuando quieras).",
    hashtags: ["android", "celularlento", "trucosandroid", "tecnologia"],
  },
  {
    id: "tip-pc-tarda-prender",
    categoria: "tip",
    tema: T.noche,
    escenas: [
      { tipo: "gancho", etiqueta: "PC LENTA", titulo: "¿Tu PC tarda *años* en prender?", sub: "Revisa esto primero", icono: "cohete" },
      { tipo: "paso", n: 1, titulo: "Abre el *Administrador de tareas*", teclas: { win: ["Ctrl", "Shift", "Esc"] } },
      { tipo: "paso", n: 2, titulo: "Ve a *Aplicaciones de arranque*", detalle: "En Windows 10 se llama «Inicio»" },
      { tipo: "paso", n: 3, titulo: "Mira el *impacto*", detalle: "Las que dicen «Alto» son las que más frenan" },
      { tipo: "paso", n: 4, titulo: "Clic derecho → *Deshabilitar*", detalle: "No se desinstalan; solo ya no abren solas al prender" },
      CIERRE_TIP,
    ],
    descripcion:
      "Por qué tu PC tarda en prender y cómo arreglarlo en 1 minuto 🚀 Desactiva los programas que arrancan solos desde el Administrador de tareas.",
    hashtags: ["pclenta", "windows", "trucosdepc", "soportetecnico"],
  },
  {
    id: "sabias-primer-bug",
    categoria: "sabias",
    tema: T.verde,
    escenas: [
      { tipo: "gancho", etiqueta: "¿SABÍAS QUE…?", titulo: "El primer «bug» fue un *bicho* de verdad", icono: "bicho" },
      { tipo: "dato", n: 1, grande: "1947", titulo: "Computadora *Harvard Mark II*", detalle: "Una máquina enorme que llenaba un cuarto" },
      { tipo: "dato", n: 2, titulo: "Una *polilla* se atoró en un relé", detalle: "Y la computadora empezó a fallar" },
      { tipo: "dato", n: 3, titulo: "La pegaron en la *bitácora*", detalle: "«First actual case of bug being found»" },
      { tipo: "dato", n: 4, titulo: "Hoy está en un *museo*", detalle: "La hoja con la polilla la guarda el Smithsonian" },
      CIERRE_DATO,
    ],
    descripcion:
      "¿Sabías que el primer «bug» de computadora fue una polilla real? 🦋 En 1947 el equipo de Grace Hopper la encontró dentro de la Harvard Mark II.",
    hashtags: ["sabiasque", "datoscuriosos", "historiadelatecnologia", "programacion", "aprendeentiktok"],
  },
  {
    id: "sabias-codigo-qr",
    categoria: "sabias",
    tema: T.naranja,
    escenas: [
      { tipo: "gancho", etiqueta: "¿SABÍAS QUE…?", titulo: "El código *QR* se inventó para *coches*", icono: "qr" },
      { tipo: "dato", n: 1, grande: "1994", titulo: "Lo creó *Denso Wave* en Japón", detalle: "Una empresa de autopartes del grupo Toyota" },
      { tipo: "dato", n: 2, titulo: "Para *rastrear piezas*", detalle: "El código de barras ya no les alcanzaba" },
      { tipo: "dato", n: 3, titulo: "Inspirado en el juego *Go*", detalle: "Las piedras blancas y negras del tablero" },
      { tipo: "dato", n: 4, titulo: "Se lee aunque esté *dañado*", detalle: "Hasta 30% roto, según su nivel de corrección" },
      CIERRE_DATO,
    ],
    descripcion:
      "¿Sabías que el código QR se inventó para rastrear piezas de autos? 🚗 Lo creó Masahiro Hara en Denso Wave en 1994.",
    hashtags: ["sabiasque", "codigoqr", "datoscuriosos", "tecnologia"],
  },
  {
    id: "sabias-wifi-nombre",
    categoria: "sabias",
    tema: T.morado,
    escenas: [
      { tipo: "gancho", etiqueta: "¿SABÍAS QUE…?", titulo: "«Wi-Fi» *no significa* nada", sub: "Y casi todos creen lo contrario", icono: "wifi" },
      { tipo: "dato", n: 1, titulo: "No es «Wireless *Fidelity*»", detalle: "Esa frase se inventó después" },
      { tipo: "dato", n: 2, grande: "1999", titulo: "Lo inventó una *agencia de marcas*", detalle: "Interbrand buscó un nombre fácil de recordar" },
      { tipo: "dato", n: 3, titulo: "Suena como *Hi-Fi*", detalle: "Por los aparatos de sonido de «alta fidelidad»" },
      { tipo: "dato", n: 4, titulo: "Su nombre técnico era *IEEE 802.11b*", detalle: "Imagina pedir «la clave del IEEE 802.11b»" },
      CIERRE_DATO,
    ],
    descripcion:
      "¿Sabías que Wi-Fi no significa «Wireless Fidelity»? 📶 Es un nombre de marca que inventó la agencia Interbrand en 1999.",
    hashtags: ["sabiasque", "wifi", "datoscuriosos", "tecnologia", "curiosidades"],
  },
  {
    id: "sabias-primer-sms",
    categoria: "sabias",
    tema: T.coral,
    escenas: [
      { tipo: "gancho", etiqueta: "¿SABÍAS QUE…?", titulo: "El primer *mensaje de texto* fue un saludo navideño", icono: "mensaje" },
      { tipo: "dato", n: 1, grande: "1992", titulo: "3 de *diciembre*", detalle: "En Reino Unido" },
      { tipo: "dato", n: 2, titulo: "Decía *«Merry Christmas»*", detalle: "«Feliz Navidad» en inglés" },
      { tipo: "dato", n: 3, titulo: "Lo enviaron desde una *computadora*", detalle: "Los celulares todavía no podían escribir mensajes" },
      { tipo: "dato", n: 4, titulo: "Nadie *contestó*", detalle: "El teléfono que lo recibió no tenía cómo responder" },
      CIERRE_DATO,
    ],
    descripcion:
      "¿Sabías que el primer SMS de la historia decía «Merry Christmas»? 🎄 Lo envió el ingeniero Neil Papworth el 3 de diciembre de 1992.",
    hashtags: ["sabiasque", "navidad", "datoscuriosos", "historiadelatecnologia"],
  },
  {
    id: "sabias-primera-webcam",
    categoria: "sabias",
    tema: T.cian,
    escenas: [
      { tipo: "gancho", etiqueta: "¿SABÍAS QUE…?", titulo: "La primera *webcam* vigilaba una *cafetera*", icono: "cafe" },
      { tipo: "dato", n: 1, grande: "1991", titulo: "Universidad de *Cambridge*", detalle: "En un laboratorio de computación" },
      { tipo: "dato", n: 2, titulo: "Para no caminar *en vano*", detalle: "Querían ver si había café sin levantarse" },
      { tipo: "dato", n: 3, titulo: "En 1993 llegó a *internet*", detalle: "Gente de todo el mundo veía la cafetera" },
      { tipo: "dato", n: 4, titulo: "Se *subastó* en eBay", detalle: "Cuando la apagaron en 2001" },
      CIERRE_DATO,
    ],
    descripcion:
      "¿Sabías que la primera webcam de la historia era para vigilar una cafetera? ☕ Pasó en la Universidad de Cambridge en 1991.",
    hashtags: ["sabiasque", "datoscuriosos", "internet", "curiosidades", "tecnologia"],
  },
];
