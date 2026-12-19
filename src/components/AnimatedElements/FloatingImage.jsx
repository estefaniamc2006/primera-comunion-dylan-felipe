import { motion, useReducedMotion } from 'framer-motion';

// Imagen con movimiento de flotación suave. Cada imagen puede tener su propia duración
// para que no se muevan todas al mismo tiempo.
export default function FloatingImage({ src, alt, className = '', duracion = 7 }) {
  const reducir = useReducedMotion();

  return (
    <motion.img
      src={src}
      alt={alt}
      className={className}
      animate={reducir ? undefined : { y: [0, -8, 0] }}
      transition={reducir ? undefined : { duration: duracion, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}
