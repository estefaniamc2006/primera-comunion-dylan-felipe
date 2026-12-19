import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Pequeñas partículas doradas que flotan con suavidad.
// Posiciones y tiempos son deterministas para que el resultado sea estable.
export default function GoldParticles({ cantidad = 12 }) {
  const reducir = useReducedMotion();

  const particulas = useMemo(
    () =>
      Array.from({ length: cantidad }, (_, i) => ({
        id: i,
        izquierda: (i * 37) % 100,
        arriba: (i * 53) % 100,
        tamanio: 3 + (i % 4) * 1.5,
        duracion: 6 + (i % 5) * 1.3,
        retraso: (i % 7) * 0.6,
      })),
    [cantidad]
  );

  if (reducir) return null;

  return (
    <div className="particulas" aria-hidden="true">
      {particulas.map((p) => (
        <motion.span
          key={p.id}
          className="particula"
          style={{ left: `${p.izquierda}%`, top: `${p.arriba}%`, width: p.tamanio, height: p.tamanio }}
          animate={{ y: [0, -18, 0], opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: p.duracion, delay: p.retraso, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
