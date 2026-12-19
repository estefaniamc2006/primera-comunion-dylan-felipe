import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '../AnimatedElements/Reveal.jsx';
import GoldParticles from '../AnimatedElements/GoldParticles.jsx';
import { invitation } from '../../data/invitationData.js';

// Sección 5 · Un mensaje para Jesús
// Usa la composición religiosa (paloma, rayos, cruz, vela, Biblia y cáliz) como elemento principal.
export default function SpiritualMessage() {
  const { espiritual } = invitation;
  const reducir = useReducedMotion();

  return (
    <div className="seccion-contenido espiritual">
      <GoldParticles cantidad={8} />

      <Reveal>
        <div className="composicion">
          {/* Rayos de luz que laten suavemente detrás de la paloma */}
          <motion.div
            className="composicion-luz"
            aria-hidden="true"
            animate={reducir ? undefined : { opacity: [0.35, 0.9, 0.35], scale: [0.96, 1.04, 0.96] }}
            transition={reducir ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.img
            src={espiritual.imagen.src}
            alt={espiritual.imagen.alt}
            className="composicion-img"
            initial={reducir ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1, y: reducir ? 0 : [0, -8, 0] }}
            transition={{
              opacity: { duration: 1.6, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 1.6, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1.6 },
            }}
          />
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <h2 className="titulo-seccion">{espiritual.titulo}</h2>
      </Reveal>

      <Reveal delay={0.4}>
        <p className="texto-espiritual">{espiritual.texto}</p>
      </Reveal>
    </div>
  );
}
