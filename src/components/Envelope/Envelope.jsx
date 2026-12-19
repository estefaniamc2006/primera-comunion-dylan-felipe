import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { invitation } from '../../data/invitationData.js';
import GoldParticles from '../AnimatedElements/GoldParticles.jsx';

const EASE = [0.22, 1, 0.36, 1];

// Fases: cerrado → sellando → abriendo → emergiendo → (onOpened)
export default function Envelope({ onOpened }) {
  const [fase, setFase] = useState('cerrado');
  const reducir = useReducedMotion();
  const temporizadores = useRef([]);
  const { envelope } = invitation;

  useEffect(() => {
    const pendientes = temporizadores.current;
    return () => pendientes.forEach(clearTimeout);
  }, []);

  const programar = (fn, ms) => {
    temporizadores.current.push(setTimeout(fn, ms));
  };

  const iniciar = () => {
    if (fase !== 'cerrado') return;
    const k = reducir ? 0.2 : 1;
    setFase('sellando');
    programar(() => setFase('abriendo'), 650 * k);
    programar(() => setFase('emergiendo'), 1500 * k);
    programar(() => onOpened(), 2600 * k);
  };

  const alTeclear = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      iniciar();
    }
  };

  const solapaAbierta = fase === 'abriendo' || fase === 'emergiendo';
  const tarjetaSaliendo = fase === 'emergiendo';

  return (
    <div className="escena-sobre">
      <GoldParticles cantidad={12} />

      {/* Los textos se desvanecen al abrir para que la tarjeta no los tape */}
      <motion.div
        className="sobre-textos"
        animate={{ opacity: fase === 'cerrado' || fase === 'sellando' ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="sobre-titulo">{envelope.titulo}</h1>
        <p className="sobre-texto">{envelope.subtitulo}</p>
      </motion.div>

      <div
        role="button"
        tabIndex={0}
        aria-label={envelope.cta}
        className={`sobre sobre--${fase}`}
        onClick={iniciar}
        onKeyDown={alTeclear}
      >
        <motion.div
          className="sobre-cuerpo"
          whileHover={fase === 'cerrado' && !reducir ? { scale: 1.02 } : undefined}
          transition={{ duration: 0.4 }}
        >
          {/* Tarjeta interior: sale del sobre al abrirlo */}
          <motion.div
            className="sobre-tarjeta"
            animate={{ y: tarjetaSaliendo ? '-62%' : '0%' }}
            transition={{ duration: 1, delay: reducir ? 0 : 0.1, ease: EASE }}
          >
            <svg viewBox="0 0 48 64" className="tarjeta-cruz" aria-hidden="true">
              <path d="M20 0h8v18h16v8H28v38h-8V26H4v-8h16z" fill="currentColor" />
            </svg>
            <span className="tarjeta-linea" />
          </motion.div>

          <div className="sobre-frente" />

          <motion.div
            className="sobre-solapa"
            style={{ zIndex: solapaAbierta ? 1 : 4 }}
            animate={{ rotateX: solapaAbierta ? 180 : 0 }}
            transition={{ duration: 0.9, ease: EASE }}
          />

          <motion.div
            className="sello"
            style={{ zIndex: 5 }}
            animate={{
              scale: fase === 'sellando' ? [1, 0.88, 1.06, 1] : 1,
              opacity: fase === 'cerrado' || fase === 'sellando' ? 1 : 0,
            }}
            transition={{ duration: 0.6 }}
          >
            <svg viewBox="0 0 48 64" className="sello-cruz" aria-hidden="true">
              <path d="M20 0h8v18h16v8H28v38h-8V26H4v-8h16z" fill="currentColor" />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      <motion.p
        className="sobre-indicacion"
        animate={fase === 'cerrado' ? { opacity: [0.45, 1, 0.45] } : { opacity: 0 }}
        transition={fase === 'cerrado' ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
      >
        {envelope.cta}
      </motion.p>
    </div>
  );
}
