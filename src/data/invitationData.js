
// =============================================================================
// DATOS DE LA INVITACIÓN
// Todos los textos y datos del evento viven en este archivo.
// Para cambiar un texto, edítalo aquí; no hace falta tocar los componentes.
// =============================================================================

export const invitation = {
  // Pantalla inicial: sobre cerrado
  envelope: {
    titulo: 'Has recibido una invitación especial',
    subtitulo: 'Con mucho cariño, te invitamos a descubrir este momento tan especial.',
    cta: 'Haz clic en la cruz para abrir la invitación',
  },

  // Sección 1 · El protagonista
  hero: {
    titulo: 'Mi primera Comunión',
    nombre: 'Dylan Felipe Chaucanes Moreno',
    // Ruta en /public. Sustituir el archivo manteniendo el nombre, o cambiar la ruta aquí.
    foto: {
      src: '/images/photos/dylan-felipe.png',
      alt: 'Fotografía de Dylan Felipe Chaucanes Moreno',
    },
    mensaje:
      '«Hoy Jesús llega a mi corazón, Pan de Vida y regalo del cielo. Acompáñame a vivir este encuentro sagrado, que guardaré por siempre en mi alma».',
  },

  // Sección 2 · Una invitación desde el corazón
  invitacion: {
    titulo: 'Una invitación desde el corazón',
    texto:
      'Con mucho cariño deseo compartir contigo uno de los momentos más especiales de mi vida. Que tu presencia haga de mi encuentro con Jesús un recuerdo inolvidable, lleno de fe y amor.',
    ilustracion: {
      src: '/images/characters/nino-angel.png',
      alt: 'Ilustración de un niño entregando un libro de oraciones a un ángel',
    },
  },

  // Sección 3 · El gran día
  evento: {
    titulo: 'El gran día',
    mensajeIntroductorio:
      'Hoy mi corazón se llena de luz al recibir a Jesús. Acompáñame a celebrar este encuentro de amor y fe que vivirá por siempre en mi alma.',
    fecha: {
      diaSemana: 'Viernes',
      dia: '25',
      mesAnio: 'Diciembre de 2026',
    },
    ceremonia: {
      hora: '10:00 a. m.',
      lugar: 'Parroquia San Pedro Apóstol',
      ciudad: 'Túquerres (Nariño)',
    },
    recepcion: {
      hora: '12:00 p. m.',
      lugar: 'Casa de Habitación, Barrio Las Nieves',
      ciudad: 'Ospina - Nariño',
    },
  },

  // Sección 4 · Las personas especiales
  familia: {
    titulo: 'Con el amor de mi familia',
    padres: ['Sandra Janneth Moreno A.', 'Jamer Chaucanes Figueroa'],
    padrinos: ['Lilian Figueroa y Lucio Chaucanes J.'],
    agradecimiento:
      '«Gracias por tomar mi mano y guiarme por el camino de la fe, la luz y el amor de Dios».',
  },

  // Sección 5 · Un mensaje para Jesús
  espiritual: {
    titulo: 'Mi Jesús, quédate conmigo',
    texto:
      'Hoy, por primera vez, te recibo, Jesús, Pan de Vida, alimento de mi alma. Entra en mi pequeño corazón y haz de él tu hogar para siempre.',
    imagen: {
      src: '/images/religious/composicion-religiosa.png',
      alt: 'Composición religiosa con una paloma, rayos de luz, una cruz, una vela, una Biblia y un cáliz',
    },
  },

  // Sección 6 · Cierre
  cierre: {
    mensaje: 'Será una alegría contar con tu presencia en este día tan especial.',
    despedida: 'Con cariño, Dylan Felipe',
  },
};

// Recursos del proyecto:
//   public/images/background/fondo-escritorio.png → fondo en pantallas horizontales
//   public/images/background/fondo-movil.png      → fondo en pantallas verticales
//   public/images/characters/nino-angel.png       → niño con libro y ángel (sección 2)
//   public/images/religious/composicion-religiosa.png → paloma, cruz, vela, Biblia y cáliz (sección 5)
//   public/images/photos/dylan-felipe.png         → fotografía de Dylan (sección 1)
//
// Pendiente: si se envían flores o decoraciones separadas, van en public/images/decorations/.
// Las cruces animadas de la transición son un SVG (AnimatedCross), no una imagen.
