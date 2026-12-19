import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Imagen que entra desde un costado y después flota muy poco.
// Sirve para ilustraciones con personajes: la entrada es lateral y el movimiento vertical es mínimo.
export default function SideEntryImage({ src, alt, className = '', desde = 'izquierda', duracion = 7 }) {
  const reducir = useReducedMotion();
  const desplazamiento = desde === 'izquierda' ? -90 : 90;

  if (reducir) {
    return <img src={src} alt={alt} className={className} />;
  }

  return (
    <motion.img
      src={src}
      alt={alt}
      className={className}
      initial={{ opacity: 0, x: desplazamiento }}
      animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
      transition={{
        opacity: { duration: 1.4, ease: EASE },
        x: { duration: 1.6, ease: EASE, delay: 0.2 },
        y: { duration: duracion, repeat: Infinity, ease: 'easeInOut', delay: 1.8 },
      }}
    />
  );
}
