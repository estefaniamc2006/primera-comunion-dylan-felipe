import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import AnimatedCross from '../AnimatedElements/AnimatedCross.jsx';
import GoldParticles from '../AnimatedElements/GoldParticles.jsx';

// Duración total de la escena (segundos). Al terminar, se muestra la invitación.
const DURACION_TOTAL = 3.8;

// Pseudoaleatorio determinista: cada cruz tiene siempre el mismo recorrido.
const azar = (semilla) => {
  const x = Math.sin(semilla * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

// Crea el recorrido de cada cruz: entran por los laterales o descienden desde arriba,
// giran un poco y se ordenan en un anillo alrededor del centro antes de desvanecerse.
function crearCruces(cantidad) {
  return Array.from({ length: cantidad }, (_, i) => {
    const r = (k) => azar(i * 7 + k);
    const origen = i % 3 === 0 ? 'arriba' : i % 2 === 0 ? 'izquierda' : 'derecha';

    const angulo = (i / cantidad) * Math.PI * 2 + r(1) * 0.4;
    const destinoX = 50 + Math.cos(angulo) * 36;
    const destinoY = 50 + Math.sin(angulo) * 30;

    let inicioX;
    let inicioY;
    if (origen === 'arriba') {
      inicioX = 8 + r(2) * 84;
      inicioY = -12;
    } else if (origen === 'izquierda') {
      inicioX = -10;
      inicioY = 10 + r(3) * 80;
    } else {
      inicioX = 110;
      inicioY = 10 + r(4) * 80;
    }

    const cercana = r(5) > 0.6; // cercanas: más grandes y nítidas; lejanas: pequeñas y suaves

    return {
      id: i,
      inicioX,
      inicioY,
      destinoX,
      destinoY,
      tamanio: cercana ? 30 + r(6) * 14 : 16 + r(6) * 10,
      lejana: !cercana,
      rotacion: (r(7) - 0.5) * 140,
      duracion: 2.2 + r(8) * 1.0,
      retraso: r(9) * 0.9,
      flotaDuracion: 4 + r(10) * 3,
    };
  });
}

function cantidadSegunPantalla() {
  const ancho = window.innerWidth || 1024;
  let n = Math.round(Math.min(Math.max(ancho / 45, 10), 24));
  // En equipos modestos se usan menos cruces para no afectar el rendimiento
  if ((navigator.hardwareConcurrency || 8) <= 4) n = Math.min(n, 12);
  return n;
}

export default function CrossTransition({ onDone }) {
  const reducir = useReducedMotion();
  const [cruces] = useState(() => crearCruces(cantidadSegunPantalla()));

  const terminar = useCallback(() => onDone(), [onDone]);

  useEffect(() => {
    const t = setTimeout(terminar, reducir ? 500 : DURACION_TOTAL * 1000);
    return () => clearTimeout(t);
  }, [terminar, reducir]);

  return (
    <div className="transicion-cruces" onClick={terminar} role="presentation">
      <GoldParticles cantidad={14} />

      {/* Halo de luz que ilumina el centro */}
      <motion.div
        className="halo"
        style={{ x: '-50%', y: '-50%' }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
      />

      {cruces.map((c) => (
        <motion.div
          key={c.id}
          className="cruz-trayecto"
          initial={{ left: `${c.inicioX}%`, top: `${c.inicioY}%`, opacity: 0 }}
          animate={{
            left: [`${c.inicioX}%`, `${c.destinoX}%`, `${c.destinoX}%`],
            top: [`${c.inicioY}%`, `${c.destinoY}%`, `${c.destinoY}%`],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: c.duracion, delay: c.retraso, ease: 'easeInOut' }}
        >
          <motion.div
            style={{ x: '-50%', y: '-50%' }}
            animate={reducir ? undefined : { rotate: [0, c.rotacion, c.rotacion * 0.5] }}
            transition={{ duration: c.duracion, delay: c.retraso, ease: 'easeInOut' }}
          >
            <AnimatedCross
              tamanio={c.tamanio}
              className={c.lejana ? 'cruz-lejana' : 'cruz-cercana'}
              duracion={c.flotaDuracion}
              retraso={c.retraso}
            />
          </motion.div>
        </motion.div>
      ))}

      {/* Cruz central que se ilumina al final de la escena */}
      <motion.div
        className="cruz-central"
        style={{ x: '-50%', y: '-50%' }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 1.6, ease: 'easeOut' }}
      >
        <AnimatedCross tamanio={84} duracion={5} />
      </motion.div>
    </div>
  );
}
