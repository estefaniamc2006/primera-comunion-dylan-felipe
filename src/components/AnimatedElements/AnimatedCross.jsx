import { motion, useReducedMotion } from 'framer-motion';

// Cruz dorada reutilizable con flotación suave.
// El recorrido del conjunto lo decide quien la usa (por ejemplo, CrossTransition);
// este componente solo se ocupa de su forma y de flotar.
export default function AnimatedCross({ tamanio = 24, className = '', duracion = 5, retraso = 0 }) {
  const reducir = useReducedMotion();

  return (
    <motion.div
      className={`cruz-animada ${className}`.trim()}
      style={{ width: tamanio }}
      animate={reducir ? undefined : { y: [0, -8, 0] }}
      transition={reducir ? undefined : { duration: duracion, delay: retraso, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 48 64" aria-hidden="true">
        <path d="M20 0h8v18h16v8H28v38h-8V26H4v-8h16z" fill="currentColor" />
      </svg>
    </motion.div>
  );
}
