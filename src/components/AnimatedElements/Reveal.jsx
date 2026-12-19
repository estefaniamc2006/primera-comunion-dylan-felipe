import { motion, useReducedMotion } from 'framer-motion';

// Aparición gradual reutilizable: cualquier bloque puede envolverse en <Reveal>.
export default function Reveal({ children, delay = 0, className = '' }) {
  const reducir = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducir ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
