// =========================================================
// Integra – Datos editables del sitio
// ---------------------------------------------------------
// Para agregar un elemento: copia una línea completa { ... },
// pégala abajo y cambia los valores. No olvides la coma al final.
//
// FOTOS: por ahora son fotos de EJEMPLO de Unsplash (internet).
// Se reemplazarán por tus fotos reales, guardadas en:
//   trabajos → img/trabajos/   ej. imagen: "img/trabajos/cocina-01.jpg"
//   herrajes → img/herrajes/   ej. imagen: "img/herrajes/bisagra.jpg"
//   melaminas→ img/melaminas/  ej. imagen: "img/melaminas/nogal.jpg"
// Si una foto no carga (sin internet), se muestra un fondo de color.
// =========================================================

const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`;

const INTEGRA_DATA = {
  // ---------- Contacto ----------
  contacto: {
    whatsapp: "527776103610",          // con 52 (México), sin espacios ni +
    telefonoVisible: "777 610 3610",
    correo: "integra.cocinas.2020@gmail.com",   // vacío = no se muestra
    horario: "Lunes a viernes de 9:00 AM a 6:00 PM. Sábados de 9:00 AM a 1:00 PM (solo consultas por WhatsApp)",
    mensajeWhatsApp: "Hola Integra, me interesa cotizar una cocina integral.",
  },

  // ---------- Cifras ----------
  cifras: [
    { numero: 500, sufijo: "+", etiqueta: "Trabajos realizados" },
    { numero: 6,   sufijo: "",  etiqueta: "Años de experiencia" },
    { numero: 5,   sufijo: "",  etiqueta: "Estados atendidos" },
  ],

  // ---------- Galería de trabajos realizados (EJEMPLO) ----------
  trabajos: [
    { imagen: U("photo-1556911220-bff31c812dba"), titulo: "Cocina con isla",      lugar: "Cuernavaca, Morelos",  descripcion: "Isla central con barra para desayunar y cubierta de cuarzo." },
    { imagen: U("photo-1588854337236-6889d631faa8"), titulo: "Cocina en L",          lugar: "Ciudad de México",     descripcion: "Gabinetes en tono oscuro con cubierta de mármol y piso de madera." },
    { imagen: U("photo-1556912173-3bb406ef7e77"), titulo: "Cocina abierta",       lugar: "Jiutepec, Morelos",    descripcion: "Integrada al comedor, con acabados en madera nogal." },
    { imagen: U("photo-1484154218962-a197022b5858"), titulo: "Cocina moderna",    lugar: "Estado de México",     descripcion: "Diseño minimalista con iluminación LED bajo gabinete." },
    { imagen: U("photo-1565538810643-b5bdb714032a"), titulo: "Cocina en U",       lugar: "Puebla, Puebla",       descripcion: "Máximo almacenamiento con cajones de cierre suave." },
    { imagen: U("photo-1600489000022-c2086d79f9d4"), titulo: "Cocina contemporánea", lugar: "Temixco, Morelos", descripcion: "Contraste de gris grafito con madera roble." },
    { imagen: U("photo-1556185781-a47769abb7ee"), titulo: "Cocina lineal",        lugar: "Acapulco, Guerrero",   descripcion: "Solución compacta para departamento, sin perder espacio." },
    { imagen: U("photo-1600585152220-90363fe7e115"), titulo: "Cocina residencial", lugar: "Cuernavaca, Morelos", descripcion: "Cocina abierta con barra de cuatro bancos y madera clara." },
  ],

  // ---------- Catálogo de melaminas (muestras de ejemplo) ----------
  // tipo: Blancos | Grises | Maderas | Lisos      acabado: Mate | Brillo | Texturizado
  // "color" dibuja la muestra mientras no haya foto; "veta": true le pone vetas de madera.
  melaminas: [
    { nombre: "Blanco Nieve",   tipo: "Blancos", acabado: "Brillo",      color: "#F6F4F0" },
    { nombre: "Blanco Hueso",   tipo: "Blancos", acabado: "Mate",        color: "#EDE6DA" },
    { nombre: "Gris Perla",     tipo: "Grises",  acabado: "Mate",        color: "#B9B7B3" },
    { nombre: "Gris Grafito",   tipo: "Grises",  acabado: "Texturizado", color: "#4A4D52" },
    { nombre: "Concreto",       tipo: "Grises",  acabado: "Texturizado", color: "#8F8A83" },
    { nombre: "Nogal",          tipo: "Maderas", acabado: "Texturizado", color: "#6B4428", veta: true },
    { nombre: "Roble Natural",  tipo: "Maderas", acabado: "Mate",        color: "#B8895A", veta: true },
    { nombre: "Encino Claro",   tipo: "Maderas", acabado: "Mate",        color: "#D3B48C", veta: true },
    { nombre: "Cerezo",         tipo: "Maderas", acabado: "Brillo",      color: "#8E4A2E", veta: true },
    { nombre: "Azul Marino",    tipo: "Lisos",   acabado: "Mate",        color: "#1C2D45" },
    { nombre: "Verde Olivo",    tipo: "Lisos",   acabado: "Mate",        color: "#6B6F4A" },
    { nombre: "Negro",          tipo: "Lisos",   acabado: "Brillo",      color: "#1E1E1F" },
  ],

  // ---------- Herrajes (PROVISIONAL: faltan las fotos reales) ----------
  // Cuando lleguen las fotos, guárdalas en img/herrajes/ y pon ej. imagen: "img/herrajes/bisagra.jpg"
  // Sin imagen se muestra un recuadro de color.
  herrajes: [
    { imagen: "", titulo: "Bisagras de cierre suave",  descripcion: "Las puertas cierran despacio y sin golpes." },
    { imagen: "", titulo: "Correderas para cajones",   descripcion: "Cajones que abren completos y se deslizan suave." },
    { imagen: "", titulo: "Jaladeras y perfiles",      descripcion: "Acabados que combinan con el estilo de tu cocina." },
    { imagen: "", titulo: "Accesorios extraíbles",     descripcion: "Organizadores, especieros y esquineros para aprovechar el espacio." },
    { imagen: "", titulo: "Pistones y elevables",      descripcion: "Puertas altas que suben y se sostienen solas." },
  ],

  // ---------- Zonas donde trabajamos ----------
  zonas: ["Morelos", "CDMX", "Pachuca", "Acapulco", "Estado de México"],

  // ---------- Opiniones de clientes (EJEMPLO) ----------
  testimonios: [
    { texto: "Cumplieron en tiempo y la cocina quedó tal como la imaginamos.", autor: "Cliente de ejemplo", lugar: "Cuernavaca" },
    { texto: "Muy buena atención desde la medición hasta la instalación.",       autor: "Cliente de ejemplo", lugar: "CDMX" },
    { texto: "Materiales de calidad y un acabado excelente. Los recomiendo.",      autor: "Cliente de ejemplo", lugar: "Jiutepec" },
  ],

  // ---------- Redes sociales (pegar los links cuando los tengas) ----------
  redes: [
    { nombre: "Facebook",  url: "#" },
    { nombre: "Instagram", url: "#" },
    { nombre: "TikTok",    url: "#" },
  ],
};
