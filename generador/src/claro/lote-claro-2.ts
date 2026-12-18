import { EscenaClaro, Ilustracion, VideoClaro } from "./tipos";

// Lote "Claro" 2 (21–23 dic 2026): 17 historias + 17 tips. Música distinta por video.
const G = (etiqueta: string, titulo: string, sub?: string): EscenaClaro => ({ tipo: "gancho", etiqueta, titulo, sub });
const K = (anio: string, titulo: string, sub: string, ilustracion: Ilustracion): EscenaClaro => ({ tipo: "capitulo", anio, titulo, sub, ilustracion });
const P = (n: number, titulo: string, sub: string, ilustracion: Ilustracion): EscenaClaro => ({ tipo: "paso", n, titulo, sub, ilustracion });
const T = (arriba: string, grande: string, abajo: string, icono?: "candado"): EscenaClaro => ({ tipo: "tarjeta", arriba, grande, abajo, icono });
const XH: EscenaClaro = { tipo: "cierre", titulo: "¿Lo sabías? *Compártelo* con alguien _curioso_", boton: "Sigue para más historias" };
const XT: EscenaClaro = { tipo: "cierre", titulo: "*Guárdalo* para cuando lo _necesites_", boton: "Sigue para más tips" };
const E = (emojis: string[], flechas = false, etiquetas?: string[]): Ilustracion => ({ tipo: "emojis", emojis, flechas, etiquetas });
const TK = (...teclas: string[]): Ilustracion => ({ tipo: "teclas", teclas });
const R = (...pasos: string[]): Ilustracion => ({ tipo: "ruta", pasos });
const L = (items: { emoji: string; texto: string; alerta?: boolean }[]): Ilustracion => ({ tipo: "lista", items });

const ESTILOS = ["lofi", "house", "synthwave", "trap", "funk", "chiptune", "dembow", "pop", "chill", "rock"];
let k = 0;
const v = (id: string, categoria: "tip" | "historia", escenas: EscenaClaro[], descripcion: string, hashtags: string[]): VideoClaro => {
  const i = k++;
  return { id, categoria, musica: { estilo: ESTILOS[(i * 3 + 1) % 10], semilla: 300 + i * 7 }, escenas, descripcion, hashtags: ["parati", "fyp", ...hashtags, "tecnologia", "mexico"] };
};

export const HISTORIAS_2: VideoClaro[] = [
  v("historia-anticitera", "historia", [
    G("MISTERIO", "Encontraron una *computadora* de _2,000 años_ en el mar", "Y nadie entendía qué era 🌊"),
    K("AÑO 1901", "Buzos sacaron un *bloque oxidado* de un _barco griego_ hundido", "Cerca de la isla de Anticitera", E(["🤿", "⚙️"], true)),
    K("DÉCADAS DESPUÉS", "Los rayos X revelaron _decenas de engranes_ ocultos", "Un mecanismo *increíble* para su época", E(["🔬", "⚙️"], true)),
    K("SU SECRETO", "Predecía *eclipses* y las fases de la _Luna_", "Se le considera la primera _computadora analógica_", E(["🌒", "☀️", "🌍"])),
    T("Hoy se le llama", "La primera computadora", "Hecha en la Grecia antigua"),
    XH,
  ], "Unos buzos encontraron en 1901 un bloque oxidado en un naufragio griego… y resultó ser una computadora de 2,000 años ⚙️🌊 El mecanismo de Anticitera.", ["misterio", "historia", "datoscuriosos"]),
  v("historia-enigma", "historia", [
    G("SECRETO", "La máquina que los nazis creían _imposible de descifrar_", "Spoiler: alguien lo logró 🔐"),
    K("1939-1945", "Enigma cifraba mensajes con *combinaciones astronómicas*", "Y su clave _cambiaba cada día_", E(["⌨️", "🔐"], true)),
    K("BLETCHLEY PARK", "_Alan Turing_ y su equipo crearon una máquina para romperla", "Basados en el trabajo de *matemáticos polacos*", E(["🧠", "⚙️"], true)),
    K("RESULTADO", "Descifrar Enigma ayudó a *acortar la guerra*", "Según historiadores, quizá _hasta 2 años_", E(["⏳"])),
    T("Hoy Turing es", "El padre de la computación", "Su idea vive en tu celular"),
    XH,
  ], "La máquina Enigma parecía imposible de descifrar… hasta que Alan Turing y su equipo la rompieron 🔐 Una historia que cambió la computación.", ["historia", "misterio", "alanturing"]),
  v("historia-primer-mensaje-internet", "historia", [
    G("INTERNET", "El primer mensaje de internet *falló* a la mitad", "Y fue de lo más épico 😅"),
    K("29 OCT 1969", "Una computadora en _UCLA_ intentó escribir *LOGIN* a otra", "Era ARPANET, el abuelo de internet", E(["🖥️", "🖥️"], true, ["UCLA", "Stanford"])),
    K("SEGUNDOS DESPUÉS", "Llegó la *L*, llegó la *O*... y el sistema _se cayó_", "El primer mensaje de internet fue: *LO*", E(["L", "O", "💥"])),
    K("UNA HORA DESPUÉS", "Lo reiniciaron y el _LOGIN_ completo funcionó", "Así empezó la red que usas hoy", E(["🌐"])),
    T("Primer mensaje de internet", "«LO»", "Solo dos letras"),
    XH,
  ], "El primer mensaje de internet (1969) iba a decir LOGIN… pero el sistema se cayó después de LO 😅🌐", ["internet", "historia", "datoscuriosos"]),
  v("historia-y2k", "historia", [
    G("MIEDO GLOBAL", "El día que el mundo temió que las _computadoras_ *se volvieran locas*", "Le dijeron el bug del milenio 💻"),
    K("AÑOS 60-90", "Para ahorrar memoria, guardaban el año con _2 dígitos_", "1999 se guardaba como *99*", { tipo: "numero", valor: 99, texto: "= 1999" }),
    K("31 DIC 1999", "¿Y si al llegar a *00* creían que era _1900_?", "Muchos temían fallas en servicios clave", L([{ emoji: "🏦", texto: "Bancos", alerta: true }, { emoji: "✈️", texto: "Aviones", alerta: true }, { emoji: "💡", texto: "Electricidad", alerta: true }])),
    K("EL RESULTADO", "Casi _no pasó nada_... porque miles lo *arreglaron a tiempo*", "Costó miles de millones de dólares", E(["👩‍💻", "✅"], true)),
    T("La lección", "Prevenir sí funciona", "El bug del año 2000 se evitó"),
    XH,
  ], "En 1999 el mundo temía que las computadoras fallaran al llegar al año 2000. ¿Por qué no pasó nada? 💻⏰ El bug del milenio.", ["historia", "y2k", "misterio"]),
  v("historia-2038", "historia", [
    G("CUENTA REGRESIVA", "Hay una fecha en que muchas computadoras podrían *fallar*: _2038_", "Y no es broma ⏰"),
    K("DESDE 1970", "Muchos sistemas cuentan el tiempo en _segundos_ desde 1970", "Un número que *no para de crecer*", { tipo: "numero", valor: 1766000000, texto: "segundos y contando" }),
    K("19 ENE 2038", "En sistemas de _32 bits_ ese número llega a su *límite*", "Y el reloj saltaría a 1901", E(["⏰", "💥"], true)),
    K("LA SOLUCIÓN", "Los sistemas modernos ya usan _64 bits_", "Alcanza para *miles de millones de años*", E(["💻", "✅"], true)),
    T("Anótalo", "19 de enero de 2038", "El nuevo «bug del milenio»"),
    XH,
  ], "El 19 de enero de 2038 muchos sistemas viejos de 32 bits llegarán al límite de su reloj ⏰ El «nuevo Y2K» que pocos conocen.", ["misterio", "datoscuriosos", "computacion"]),
  v("historia-heron-expendedora", "historia", [
    G("INVENTO ANTIGUO", "La primera _máquina expendedora_ tiene casi *2,000 años*", "Y vendía agua 💧"),
    K("SIGLO I", "_Herón de Alejandría_ era un inventor griego en Egipto", "Diseñó decenas de *máquinas*", E(["🏛️"])),
    K("EL TRUCO", "Metías una _moneda_, caía sobre una *palanca*", "Y la palanca abría una válvula de agua", E(["🪙", "⚙️", "💧"], true)),
    K("Y TAMBIÉN", "Creó una esfera que giraba con _vapor_", "La *eolípila*, abuela de las turbinas", E(["♨️"])),
    T("Hace 2,000 años", "Ya había máquinas automáticas", "Hoy las ves en cualquier tienda"),
    XH,
  ], "La primera máquina expendedora la inventó Herón de Alejandría hace casi 2,000 años: metías una moneda y salía agua 🪙💧", ["historia", "inventos", "datoscuriosos"]),
  v("historia-hedy-lamarr", "historia", [
    G("HISTORIA REAL", "Una _actriz de Hollywood_ ayudó a crear la base del *WiFi*", "Su historia es increíble 🎬"),
    K("AÑOS 40", "_Hedy Lamarr_ era estrella de cine... y también *inventora*", "Pocos conocían su otro talento", E(["🎬", "💡"], true)),
    K("1942", "Patentó un sistema de *salto de frecuencias*", "Para que nadie pudiera _interferir_ señales", E(["📻", "📡"], true)),
    K("HOY", "Esa idea es _precursora_ del WiFi y el Bluetooth", "Hoy está *en tu bolsillo*", E(["📶", "🎧"])),
    T("Muchos la llaman", "La mamá del WiFi", "Actriz e inventora"),
    XH,
  ], "Hedy Lamarr fue estrella de Hollywood… y patentó en 1942 el salto de frecuencias, precursor del WiFi y el Bluetooth 🎬📶", ["historia", "mujeresenlaciencia", "wifi"]),
  v("historia-quipu-inca", "historia", [
    G("MISTERIO INCA", "Los incas guardaban _datos_ en *cuerdas con nudos*", "Sin escritura como la nuestra 🪢"),
    K("IMPERIO INCA", "Se llamaban _quipus_: cuerdas de colores", "Cada nudo era un *número*", E(["🪢"])),
    K("SU SISTEMA", "Usaban un sistema _decimal_, como el nuestro", "Registraban personas, cosechas y más", L([{ emoji: "👥", texto: "Personas" }, { emoji: "🌽", texto: "Cosechas" }, { emoji: "🦙", texto: "Llamas" }])),
    K("EL MISTERIO", "Algunos quipus *aún no se descifran*", "Podrían guardar _historias_", E(["❓"])),
    T("Era como un", "Excel hecho de cuerdas", "Una base de datos de hace siglos"),
    XH,
  ], "Los incas guardaban datos en cuerdas con nudos llamadas quipus 🪢 Algunos todavía no se han descifrado.", ["historia", "incas", "misterio"]),
  v("historia-24-horas-egipto", "historia", [
    G("EGIPTO", "¿Por qué el día tiene _24 horas_?", "La respuesta está en el *antiguo Egipto* 🏺"),
    K("HACE +3,000 AÑOS", "Los egipcios dividieron la _noche_ en *12 partes*", "Guiándose por las estrellas", E(["🌙", "⭐"])),
    K("DE DÍA", "Con _relojes de sol_ dividieron el día en otras *12*", "12 + 12 = 24 horas", E(["☀️", "🕛"])),
    K("Y DE NOCHE", "También usaban _relojes de agua_", "Se llamaban *clepsidras*", E(["💧", "⏳"])),
    T("Tu celular usa", "Una idea egipcia", "24 horas desde hace milenios"),
    XH,
  ], "¿Por qué el día tiene 24 horas? Los antiguos egipcios dividieron la noche en 12 partes y el día en otras 12 🏺☀️🌙", ["historia", "egipto", "sabiasque"]),
  v("historia-base-60", "historia", [
    G("PREGUNTA", "¿Por qué una hora tiene _60 minutos_ y no 100?", "Culpa de *Mesopotamia* 🧮"),
    K("HACE +4,000 AÑOS", "Sumerios y babilonios contaban en _base 60_", "Nosotros contamos en base 10", { tipo: "numero", valor: 60, texto: "su número favorito" }),
    K("¿POR QUÉ 60?", "Se divide *exacto* entre muchos números", "Perfecto para _repartir_ y medir", L([{ emoji: "➗", texto: "60 ÷ 2 = 30" }, { emoji: "➗", texto: "60 ÷ 3 = 20" }, { emoji: "➗", texto: "60 ÷ 4 = 15" }])),
    K("HOY", "Por eso: _60 segundos_, *60 minutos* y círculos de 360°", "Una herencia de hace milenios", E(["⏱️", "🧭"])),
    T("Cada vez que ves la hora", "Usas matemática antigua", "Base 60, desde hace 4,000 años"),
    XH,
  ], "¿Por qué una hora tiene 60 minutos y no 100? Por los sumerios y babilonios, que contaban en base 60 hace más de 4,000 años 🧮⏱️", ["historia", "matematicas", "sabiasque"]),
  v("historia-telar-jacquard", "historia", [
    G("ORIGEN", "La _programación_ nació en una *fábrica de telas*", "No es broma 🧵"),
    K("AÑO 1804", "_Joseph Jacquard_ creó un telar automático", "Tejía dibujos *complicadísimos* solo", E(["🧵"])),
    K("EL SECRETO", "Usaba _tarjetas perforadas_: hoyo sí, hoyo no", "Como un *1* y un *0*", { tipo: "binario" }),
    K("DESPUÉS", "Las primeras computadoras usaron _tarjetas perforadas_", "Se programó así por décadas", E(["🗂️", "💻"], true)),
    T("Todo empezó en", "Un telar de 1804", "La abuela de la programación"),
    XH,
  ], "La programación tiene su origen en un telar de 1804 que usaba tarjetas perforadas 🧵💻 El telar de Jacquard.", ["historia", "programacion", "datoscuriosos"]),
  v("historia-ada-lovelace", "historia", [
    G("HISTORIA", "La _primera programadora_ de la historia vivió en *1843*", "Antes de que existieran las computadoras 🤯"),
    K("1843", "_Ada Lovelace_ escribió un algoritmo para una máquina", "La *Máquina Analítica* de Charles Babbage", E(["📜", "⚙️"], true)),
    K("EL GIRO", "Esa máquina _nunca se terminó_ de construir", "Ada programó algo que *no existía*", E(["🚧"])),
    K("SU VISIÓN", "Imaginó máquinas que podrían crear _música_", "Más allá de *solo hacer cuentas*", E(["🎵", "🖼️"])),
    T("Hoy existe un", "Lenguaje llamado Ada", "En su honor"),
    XH,
  ], "Ada Lovelace escribió en 1843 un programa para una máquina que nunca se terminó de construir 🤯 La primera programadora de la historia.", ["historia", "mujeresenlaciencia", "programacion"]),
  v("historia-telegrafo-morse", "historia", [
    G("COMUNICACIÓN", "El primer _mensaje instantáneo_ se envió en *1844*", "Sin internet ni celulares 📡"),
    K("24 MAYO 1844", "_Samuel Morse_ mandó un mensaje por cable a otra ciudad", "De Washington a Baltimore, en *segundos*", E(["🏛️", "⚡", "🏙️"], true)),
    K("EL CÓDIGO", "Cada letra era una mezcla de _puntos y rayas_", "Así se escribe SOS:", { tipo: "comando", texto: "··· ——— ···" }),
    K("HOY", "Tus _mensajes de texto_ son sus nietos", "Y viajan en *milisegundos*", E(["💬"])),
    T("Su primer mensaje", "«¿Qué ha hecho Dios?»", "Una frase de la Biblia"),
    XH,
  ], "En 1844 Samuel Morse envió el primer mensaje por telégrafo de Washington a Baltimore 📡 El abuelo de tus mensajes de texto.", ["historia", "comunicacion", "sabiasque"]),
  v("historia-titanic-radio", "historia", [
    G("TRAGEDIA", "El _Titanic_ pidió ayuda con una *tecnología nueva*", "Y eso cambió los barcos para siempre 🚢"),
    K("14 ABRIL 1912", "Tras chocar con un iceberg enviaron _CQD_ y *SOS*", "Por telégrafo sin cables", E(["🚢", "🧊"])),
    K("EL PROBLEMA", "Un barco cercano tenía la radio _apagada_", "Su operador ya se había *ido a dormir*", E(["📻", "😴"])),
    K("DESPUÉS", "Se exigió _radio las 24 horas_ en los barcos", "Nacieron reglas de *emergencia* que siguen vigentes", E(["📡", "✅"], true)),
    T("Desde esa noche", "La radio salva vidas", "Una lección que cambió el mar"),
    XH,
  ], "El Titanic pidió ayuda por telégrafo sin cables, pero un barco cercano tenía la radio apagada 🚢📻 Después de eso, todo cambió.", ["historia", "titanic", "misterio"]),
  v("historia-primera-foto", "historia", [
    G("FOTOGRAFÍA", "La _primera foto_ de la historia tardó *horas* en tomarse", "Tu celular lo hace en milisegundos 📸"),
    K("1826-1827", "_Nicéphore Niépce_ fotografió la vista desde su ventana", "En *Francia*", E(["🪟", "🏠"], true)),
    K("EXPOSICIÓN", "La cámara estuvo abierta _horas_ o incluso *días*", "Por eso el sol ilumina *ambos lados*", E(["⏳", "☀️"])),
    K("HOY", "Tu celular toma fotos en _milésimas de segundo_", "Y hasta en modo noche", E(["📱"])),
    T("De horas a", "Una milésima de segundo", "En menos de 200 años"),
    XH,
  ], "La primera fotografía de la historia (Niépce, 1826-1827) necesitó horas o días de exposición 📸 Hoy tu celular lo hace en milisegundos.", ["historia", "fotografia", "datoscuriosos"]),
  v("historia-primer-spam", "historia", [
    G("INTERNET", "El primer _correo spam_ es de *1978*", "Y lo mandó un vendedor 📧"),
    K("1978", "_Gary Thuerk_ mandó un anuncio a cientos de usuarios de ARPANET", "Vendía *computadoras*", E(["📧", "👥"], true)),
    K("REACCIÓN", "La gente se _enojó_ muchísimo", "Pero dicen que *sí vendió*", E(["😠", "💰"])),
    K("HOY", "Casi la _mitad_ de los correos del mundo son *spam*", "Los filtros trabajan sin parar", { tipo: "numero", valor: 45, sufijo: "%", texto: "aprox. de los correos" }),
    T("Todo empezó con", "Un solo correo", "Enviado hace casi 50 años"),
    XH,
  ], "El primer correo spam se envió en 1978 a cientos de usuarios de ARPANET 📧 Hoy casi la mitad de los correos del mundo son spam.", ["internet", "historia", "sabiasque"]),
  v("historia-cifrado-cesar", "historia", [
    G("SECRETOS", "_Julio César_ escondía sus mensajes con un *truco*", "Y hoy lo usas sin saber 🔐"),
    K("ROMA ANTIGUA", "Movía cada letra _3 lugares_ en el abecedario", "A → D, B → E, C → F", { tipo: "comando", texto: "HOLA → KROD" }),
    K("SI LO ATRAPABAN", "El enemigo solo veía _letras sin sentido_", "Solo quien sabía la *clave* lo leía", E(["📜", "🔑"], true)),
    K("HOY", "Tus chats y páginas con candado usan _cifrado_", "Millones de veces *más fuerte*", E(["💬", "🔒"])),
    T("Se llama", "Cifrado César", "El abuelo del candado de internet", "candado"),
    XH,
  ], "Julio César escondía sus mensajes moviendo cada letra 3 lugares 🔐 Así nació una de las primeras formas de cifrado.", ["historia", "ciberseguridad", "datoscuriosos"]),
];

export const TIPS_2: VideoClaro[] = [
  v("claro-deshacer-rehacer", "tip", [
    G("ATAJO", "¿Borraste algo *sin querer*? Recupéralo en _1 segundo_"),
    P(1, "_Deshace_ lo último que hiciste", "Funciona en Word, Excel, carpetas y más", TK("Ctrl", "Z")),
    P(2, "Y si te arrepientes, *rehazlo*", "En Mac: _Cmd + Z_ y _Cmd + Shift + Z_", TK("Ctrl", "Y")),
    T("Tip extra", "Ctrl + Z te salva", "Hasta si borraste un archivo de una carpeta"),
    XT,
  ], "¿Borraste algo sin querer? Ctrl + Z lo deshace y Ctrl + Y lo rehace ⌨️ Funciona en casi todos los programas.", ["atajosdeteclado", "trucosdepc", "windows"]),
  v("claro-alt-tab", "tip", [
    G("ATAJO", "Deja de buscar ventanas con el *mouse*"),
    P(1, "Cambia de ventana _al instante_", "Mantén Alt y presiona Tab varias veces", TK("Alt", "Tab")),
    P(2, "Ve *todas* tus ventanas de un vistazo", "Y elige con un clic", TK("Win", "Tab")),
    T("Menos mouse", "Más rapidez", "Ideal para trabajar o estudiar"),
    XT,
  ], "Cambia de ventana al instante con Alt + Tab y ve todas tus ventanas con Win + Tab 🪟⌨️", ["atajosdeteclado", "windows", "productividad"]),
  v("claro-escritorios-virtuales", "tip", [
    G("WINDOWS", "Ten _2 computadoras_ en una sola *pantalla*"),
    P(1, "Crea un *escritorio nuevo*", "Totalmente vacío y ordenado", TK("Win", "Ctrl", "D")),
    P(2, "Cambia entre _escritorios_", "Con las flechas izquierda y derecha", TK("Win", "Ctrl", "→")),
    T("Ideal para", "Separar trabajo y escuela", "O tus juegos de tus tareas"),
    XT,
  ], "Crea escritorios virtuales en Windows con Win + Ctrl + D y cámbiate con Win + Ctrl + flechas 🖥️", ["windows", "trucosdepc", "productividad"]),
  v("claro-administrador-tareas", "tip", [
    G("PC TRABADA", "¿Un programa *no responde*? Ciérralo así"),
    P(1, "Abre el _Administrador de tareas_ directo", "Sin pasar por Ctrl + Alt + Supr", TK("Ctrl", "Shift", "Esc")),
    P(2, "Cierra el programa _trabado_", "Sin reiniciar toda la compu", R("Procesos", "Elige el programa trabado", "Finalizar tarea")),
    T("Así de fácil", "Adiós programa congelado", "Y no pierdes lo demás"),
    XT,
  ], "¿Un programa se trabó? Abre el Administrador de tareas con Ctrl + Shift + Esc y finaliza la tarea 🖥️", ["windows", "soportetecnico", "trucosdepc"]),
  v("claro-configuracion-rapida", "tip", [
    G("WINDOWS 11", "2 atajos que _casi nadie_ usa y son *oro*"),
    P(1, "Abre la *Configuración* al instante", "Sin buscar en el menú Inicio", TK("Win", "I")),
    P(2, "Abre la _configuración rápida_", "WiFi, volumen, brillo y Bluetooth", TK("Win", "A")),
    T("Win + I y Win + A", "Todo a un atajo", "Funciona en Windows 11"),
    XT,
  ], "Win + I abre la Configuración y Win + A la configuración rápida (WiFi, volumen, brillo) ⚙️ Atajos de Windows 11.", ["windows", "atajosdeteclado", "trucosdepc"]),
  v("claro-carpeta-nueva", "tip", [
    G("ORDEN", "Crea carpetas *más rápido* que con clic derecho"),
    P(1, "Crea una _carpeta nueva_", "Dentro del Explorador de archivos", TK("Ctrl", "Shift", "N")),
    P(2, "Cámbiale el *nombre*", "Selecciona el archivo o carpeta y presiona F2", TK("F2")),
    T("Tus archivos", "Ordenados en segundos", "Sin tocar el mouse"),
    XT,
  ], "Crea una carpeta nueva con Ctrl + Shift + N y cámbiale el nombre con F2 📁⌨️", ["windows", "atajosdeteclado", "organizacion"]),
  v("claro-borrar-palabras", "tip", [
    G("ESCRIBE MÁS RÁPIDO", "Deja de borrar _letra por letra_"),
    P(1, "Borra una *palabra completa*", "En Word, chats, correos y navegador", TK("Ctrl", "⌫")),
    P(2, "Muévete _palabra por palabra_", "Con las flechas izquierda y derecha", TK("Ctrl", "←")),
    T("Pequeño truco", "Gran diferencia", "Escribe y corrige más rápido"),
    XT,
  ], "Ctrl + Retroceso borra una palabra completa y Ctrl + flechas te mueve palabra por palabra ⌨️✍️", ["atajosdeteclado", "productividad", "estudiantes"]),
  v("claro-youtube-atajos", "tip", [
    G("YOUTUBE", "3 atajos de YouTube en la compu que _no conocías_"),
    P(1, "*Pausa* y reproduce", "Sin buscar el botón", TK("K")),
    P(2, "Atrás o adelante _10 segundos_", "J retrocede, L adelanta", TK("J", "L")),
    P(3, "Acelera el video", "Y con Shift + < lo haces más lento", TK("Shift", ">")),
    XT,
  ], "Atajos de YouTube en la compu: K pausa, J y L saltan 10 segundos, Shift + > acelera ▶️⌨️", ["youtube", "atajosdeteclado", "trucos"]),
  v("claro-gmail-deshacer", "tip", [
    G("GMAIL", "¿Enviaste un correo *por error*? Recupéralo"),
    P(1, "Dale más tiempo al botón _Deshacer_", "Desde Gmail en la computadora", R("⚙️ Configuración", "Ver toda la configuración", "Deshacer el envío: 30 segundos")),
    P(2, "Al enviar, toca _Deshacer_", "Aparece abajo a la izquierda", E(["📧", "↩️"], true)),
    T("Tienes hasta", "30 segundos", "Para arrepentirte"),
    XT,
  ], "En Gmail puedes deshacer un correo enviado: sube el tiempo a 30 segundos en Configuración 📧↩️", ["gmail", "trucos", "oficina"]),
  v("claro-whatsapp-hd", "tip", [
    G("WHATSAPP", "Deja de mandar fotos *borrosas* por WhatsApp"),
    P(1, "Elige la foto y activa _HD_", "El ícono HD aparece arriba al enviar", R("Elige la foto", "Toca el ícono HD", "Alta calidad")),
    P(2, "O déjalo *siempre* en HD", "En la configuración de WhatsApp", R("Configuración", "Almacenamiento y datos", "Calidad de subida: HD")),
    T("Tus fotos", "Nítidas siempre", "Ocupan un poco más de datos"),
    XT,
  ], "Manda fotos en HD por WhatsApp: toca el ícono HD al enviar o actívalo en Almacenamiento y datos 📸", ["whatsapp", "trucos", "celular"]),
  v("claro-encontrar-celular", "tip", [
    G("CELULAR PERDIDO", "¿Perdiste tu celular? Encuéntralo _desde la compu_"),
    P(1, "En Android entra a _Encontrar mi dispositivo_", "google.com/android/find con tu cuenta de Google", E(["💻", "📱"], true)),
    P(2, "Puedes hacerlo *sonar*, bloquearlo o borrarlo", "Aunque esté en silencio, *suena*", L([{ emoji: "🔊", texto: "Hacerlo sonar" }, { emoji: "🔒", texto: "Bloquearlo" }, { emoji: "🗑️", texto: "Borrar datos" }])),
    P(3, "En iPhone usa la app _Encontrar_", "O entra a icloud.com/find", E(["📍"])),
    XT,
  ], "¿Perdiste tu celular? En Android entra a google.com/android/find y en iPhone a icloud.com/find 📱📍", ["celular", "seguridad", "trucos"]),
  v("claro-correo-falso", "tip", [
    G("ESTAFAS", "3 señales de un *correo o mensaje falso*"),
    P(1, "Revisa estas _señales_", "Si ves una, *desconfía*", L([{ emoji: "⏰", texto: "Te mete prisa: «¡Hoy se bloquea!»", alerta: true }, { emoji: "🔗", texto: "El link no es del sitio oficial", alerta: true }, { emoji: "🔑", texto: "Te pide contraseña o código", alerta: true }])),
    P(2, "Entra *tú mismo* a la app o página oficial", "Nunca desde el link del mensaje", E(["🙅", "🔗"])),
    T("Regla de oro", "Tu banco nunca pide tu NIP", "Ni por correo, ni por mensaje", "candado"),
    XT,
  ], "3 señales de un correo o mensaje falso: te apura, el link no es oficial y te pide contraseñas o códigos 🚨 Tu banco nunca pide tu NIP.", ["estafas", "seguridadinformatica", "ciberseguridad"]),
  v("claro-contrasena-segura", "tip", [
    G("SEGURIDAD", "¿Tu contraseña está en esta lista? *Cámbiala ya*"),
    P(1, "Las contraseñas _más usadas_ son las más hackeadas", "Las prueban primero", L([{ emoji: "❌", texto: "123456", alerta: true }, { emoji: "❌", texto: "password", alerta: true }, { emoji: "❌", texto: "Tu fecha de nacimiento", alerta: true }])),
    P(2, "Mejor usa una *frase larga*", "Fácil de recordar, difícil de adivinar", { tipo: "comando", texto: "MiPerroComeTacos2026!" }),
    T("Una frase larga", "Vale más que una clave rara", "Y usa una distinta en cada app", "candado"),
    XT,
  ], "Las contraseñas más usadas son las primeras que prueban los hackers 🔐 Usa una frase larga y una distinta en cada app.", ["seguridadinformatica", "contrasenas", "ciberseguridad"]),
  v("claro-reporte-bateria", "tip", [
    G("LAPTOP", "Descubre si la *batería de tu laptop* ya está gastada"),
    P(1, "Abre la _Terminal_", "Clic derecho en el botón Inicio", R("Clic derecho en Inicio", "Terminal")),
    P(2, "Escribe este comando y Enter", "Crea un reporte de tu batería", { tipo: "comando", texto: "powercfg /batteryreport" }),
    P(3, "Abre _battery-report.html_", "Compara la *capacidad de diseño* con la *capacidad completa*", E(["📄", "🔋"], true)),
    XT,
  ], "Con powercfg /batteryreport Windows te dice qué tan gastada está la batería de tu laptop 🔋💻", ["laptop", "windows", "soportetecnico"]),
  v("claro-google-lens", "tip", [
    G("CELULAR", "Traduce _cualquier texto_ solo con la *cámara*"),
    P(1, "Abre _Google Lens_", "Está en la app de Google o en tu cámara", E(["📷"])),
    P(2, "Apunta y toca *Traducir*", "La traducción aparece encima del texto", R("Apunta al texto", "Toca «Traducir»")),
    T("Traduce", "Menús, letreros y tareas", "Sin escribir nada"),
    XT,
  ], "Con Google Lens traduces cualquier texto con la cámara del celular: menús, letreros, instructivos 📷🌎", ["celular", "trucos", "estudiantes"]),
  v("claro-llamadas-spam", "tip", [
    G("LLAMADAS", "¿Te llaman de *números desconocidos* todo el día?"),
    P(1, "En Android: activa el _filtro de spam_", "En la app Teléfono de Google", R("App Teléfono → ⋮", "Configuración", "Identificador de llamadas y spam")),
    P(2, "En iPhone: *silencia desconocidos*", "Te llegan al buzón sin sonar", R("Ajustes → Apps", "Teléfono", "Silenciar desconocidos")),
    T("Por fin", "Adiós llamadas molestas", "Tus contactos sí suenan"),
    XT,
  ], "Bloquea llamadas spam: en Android activa el identificador de spam y en iPhone silencia los números desconocidos 📵", ["celular", "trucos", "android"]),
  v("claro-luz-nocturna", "tip", [
    G("TUS OJOS", "¿Te cansas de la *pantalla* en la noche?"),
    P(1, "Activa la _luz nocturna_ en Windows", "Pone la pantalla en tonos cálidos", R("Configuración", "Sistema → Pantalla", "Luz nocturna: Activar")),
    P(2, "Prográmala para el *atardecer*", "Se activa sola cada noche", E(["🌇", "🌙"], true)),
    T("Menos luz azul", "Ojos más descansados", "Ideal si usas la PC de noche"),
    XT,
  ], "Activa la luz nocturna de Windows y prográmala para el atardecer: tus ojos te lo agradecerán 🌙💻", ["windows", "trucosdepc", "salud"]),
];
