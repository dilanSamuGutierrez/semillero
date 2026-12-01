// Contenido de Semillero. Negocio CONCEPTUAL para portafolio DILNIC:
// todo lo marcado como "ejemplo" debe reemplazarse por datos reales.

export const negocio = {
  nombre: "Semillero",
  descripcion: "Jardín infantil en Bogotá para niños de 1 a 5 años. Aprendizaje por juego, huerta, arte y grupos pequeños.",
  // ejemplo
  direccion: "Calle 93B # 17-40, Chicó, Bogotá",
  // ejemplo
  telefonoVisible: "+57 300 000 0000",
  // ejemplo — número sin espacios para wa.me
  whatsapp: "573000000000",
  // ejemplo
  correo: "hola@semillero.co",
  // ejemplo
  horario: "Lunes a viernes · 7:00 a. m. – 5:00 p. m.",
  instagram: "https://www.instagram.com/",
};

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const enlaceMapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(negocio.direccion)}`;

export const navegacion = [
  { texto: "Nosotros", href: "#historia" },
  { texto: "Actividades", href: "#actividades" },
  { texto: "Adaptación", href: "#adaptacion" },
  { texto: "Preguntas", href: "#preguntas" },
];

export const pilaresHero = [
  { icono: "BookOpen", titulo: "Cuentos cada día", texto: "Lectura en voz alta desde la sala cuna", tono: "cielo" },
  { icono: "Sprout", titulo: "Huerta propia", texto: "Siembran, riegan y cosechan", tono: "salvia" },
  { icono: "Palette", titulo: "Taller de arte", texto: "Barro, pintura y materiales naturales", tono: "mandarina" },
  { icono: "Music", titulo: "Música y cuerpo", texto: "Ritmo, baile y juego libre", tono: "maiz" },
] as const;

export const historiaPuntos = [
  { icono: "Shapes", titulo: "Aprender haciendo", texto: "Cada idea pasa por las manos." },
  { icono: "HeartHandshake", titulo: "Profes de planta", texto: "Licenciadas en pedagogía infantil." },
  { icono: "Leaf", titulo: "Ritmo propio", texto: "Sin afanes ni planas." },
] as const;

export const pilares = [
  { icono: "BookHeart", titulo: "Lenguaje y lectura", texto: "Cuentos, rimas y conversación diaria para que encuentren sus propias palabras.", tono: "cielo" },
  { icono: "Puzzle", titulo: "Pensamiento curioso", texto: "Clasificar, contar y resolver retos con materiales que se pueden tocar.", tono: "mandarina" },
  { icono: "Bike", titulo: "Cuerpo activo", texto: "Patio, circuitos y movimiento libre todas las mañanas, haga sol o llueva.", tono: "salvia" },
  { icono: "Brush", titulo: "Expresión y arte", texto: "Barro, témpera y música para decir lo que todavía no saben explicar.", tono: "maiz" },
] as const;

// ejemplo: cifras de referencia del modelo del jardín
export const cifras = [
  { valor: 12, sufijo: "", texto: "niños máximo por grupo", icono: "Users" },
  { valor: 2, sufijo: "", texto: "profes por salón", icono: "Smile" },
];

export const checklist = ["Grupos de 1 a 5 años", "Alimentación preparada en casa", "Huerta y patio al aire libre", "Informe de avances cada mes"];

export const rutina = [
  { hora: "7:30", texto: "Llegada y juego libre" },
  { hora: "9:00", texto: "Círculo y cuento" },
  { hora: "10:00", texto: "Huerta o patio" },
  { hora: "11:30", texto: "Almuerzo en mesa" },
  { hora: "1:00", texto: "Siesta" },
  { hora: "3:00", texto: "Taller de arte o música" },
];

// ejemplo: indicadores que se comparten en el informe mensual
export const avances = [
  { texto: "Lenguaje", valor: 72 },
  { texto: "Motricidad", valor: 84 },
  { texto: "Autonomía", valor: 66 },
];

export const lugarPuntos = [
  { icono: "Sun", titulo: "Salones con luz natural", texto: "Ventanales, madera y plantas: espacios tranquilos para concentrarse.", tono: "maiz" },
  { icono: "TreePine", titulo: "Patio y huerta", texto: "Más de una hora al aire libre cada día.", tono: "salvia" },
  { icono: "Utensils", titulo: "Cocina propia", texto: "Menú semanal sin ultraprocesados, publicado los viernes.", tono: "mandarina" },
] as const;

export const actividades = [
  {
    numero: "01", titulo: "Huerta y naturaleza", imagen: "actividadHuerta", tono: "salvia",
    texto: "Siembran lechuga y caléndulas, riegan por turnos y ven crecer lo que plantaron. Aprenden a esperar y a cuidar.",
    etiquetas: ["Paciencia", "Ciencia", "Cuidado", "Aire libre"],
    nota: { titulo: "Se lleva a casa", texto: "Una plántula en su vaso cada mes." },
    doodle: "regadera",
  },
  {
    numero: "02", titulo: "Arte y barro", imagen: "actividadArte", tono: "mandarina",
    texto: "Pintura con los dedos, arcilla y materiales del patio. El proceso importa más que el resultado.",
    etiquetas: ["Motricidad fina", "Color", "Texturas", "Expresión"],
    nota: { titulo: "Se lleva a casa", texto: "Su carpeta de obras al final de cada periodo." },
    doodle: "lapiz",
  },
  {
    numero: "03", titulo: "Música y movimiento", imagen: "actividadMusica", tono: "cielo",
    texto: "Ritmo con instrumentos de madera, baile y juegos de equilibrio que fortalecen el cuerpo y la confianza.",
    etiquetas: ["Ritmo", "Equilibrio", "Coordinación", "Juego"],
    nota: { titulo: "Se lleva a casa", texto: "La canción de la semana para cantar en familia." },
    doodle: "nota",
  },
  {
    numero: "04", titulo: "Cuentos y palabras", imagen: "actividadCuentos", tono: "maiz",
    texto: "Lectura en voz alta, títeres y conversación para ampliar su vocabulario y su forma de contar el mundo.",
    etiquetas: ["Vocabulario", "Escucha", "Imaginación", "Inglés básico"],
    nota: { titulo: "Se lleva a casa", texto: "Un libro prestado de la biblioteca cada viernes." },
    doodle: "libro",
  },
] as const;

export const adaptacion = [
  { numero: "01", titulo: "Visita y recorrido", texto: "Conocen los salones, la huerta y el patio con calma, juntos.", imagen: "adaptacion1", tono: "mandarina" },
  { numero: "02", titulo: "Conocer a la profe", texto: "Un rato de juego con su profe y su grupo, con ustedes cerca.", imagen: "adaptacion2", tono: "salvia" },
  { numero: "03", titulo: "Primera semana corta", texto: "Jornadas que crecen día a día, a su ritmo y sin afanes.", imagen: "adaptacion3", tono: "cielo" },
] as const;

export const preguntas = [
  { pregunta: "¿Desde qué edad reciben niños?", respuesta: "Desde los 12 meses en sala cuna, hasta los 5 años en transición. Los grupos se arman por edad y nunca superan los 12 niños." },
  { pregunta: "¿Cómo es la alimentación?", respuesta: "Cocinamos en el jardín: onces y almuerzo con menú semanal sin ultraprocesados. Si tu hijo tiene una dieta especial, la adaptamos con su pediatra." },
  { pregunta: "¿Cómo me entero de su día?", respuesta: "Recibes fotos y un resumen diario por la app del jardín, y cada mes un informe de avances conversado con su profe." },
  { pregunta: "¿Qué pasa si llora los primeros días?", respuesta: "Es parte de la adaptación. Por eso la primera semana es corta y gradual, y puedes quedarte cerca los primeros días." },
];

// ejemplo: valores de referencia en COP
export const jornadas = [
  { nombre: "Media jornada", horario: "7:30 a. m. – 12:30 p. m.", precio: "$1.150.000", detalle: "Incluye onces" },
  { nombre: "Jornada completa", horario: "7:30 a. m. – 4:30 p. m.", precio: "$1.680.000", detalle: "Incluye onces y almuerzo" },
];

export const edades = ["1 año", "2 años", "3 años", "4 años", "5 años"];
export const horasVisita = ["8:00 a. m.", "10:00 a. m.", "2:30 p. m.", "4:00 p. m."];
