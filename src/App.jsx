
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import Envelope from './components/Envelope/Envelope.jsx';
import CrossTransition from './components/CrossTransition/CrossTransition.jsx';
import Hero from './components/Hero/Hero.jsx';
import InvitationMessage from './components/InvitationMessage/InvitationMessage.jsx';
import EventDetails from './components/EventDetails/EventDetails.jsx';
import Family from './components/Family/Family.jsx';
import SpiritualMessage from './components/SpiritualMessage/SpiritualMessage.jsx';
import Closing from './components/Closing/Closing.jsx';
import Navigation from './components/Navigation/Navigation.jsx';

// Orden narrativo obligatorio de la invitación.
const SECCIONES = [Hero, InvitationMessage, EventDetails, Family, SpiritualMessage, Closing];
const EASE = [0.22, 1, 0.36, 1];

export default function App() {
  const [fase, setFase] = useState('sobre');
  const [indice, setIndice] = useState(0);
  const [direccion, setDireccion] = useState(1);
  const [musicaActiva, setMusicaActiva] = useState(false);

  const inicioTactil = useRef(null);
  const audioRef = useRef(null);
  const reducir = useReducedMotion();

  const invitacionVisible = fase === 'invitacion';
  const total = SECCIONES.length;
  const Seccion = SECCIONES[indice];
  const desplazamiento = reducir ? 0 : 40;

  const iniciarMusica = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setMusicaActiva(true);
    } catch (error) {
      console.warn('No se pudo iniciar la música:', error);
      setMusicaActiva(false);
    }
  }, []);

  const alternarMusica = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      await iniciarMusica();
    } else {
      audio.pause();
      setMusicaActiva(false);
    }
  };

  const irA = useCallback(
    (destino) => {
      const n = Math.min(Math.max(destino, 0), total - 1);
      if (n === indice) return;
      setDireccion(n > indice ? 1 : -1);
      setIndice(n);
    },
    [indice, total]
  );

  const alAbrirSobre = useCallback(() => {
    iniciarMusica();
    setFase('cruces');
  }, [iniciarMusica]);

  const alTerminarCruces = useCallback(() => setFase('invitacion'), []);

  useEffect(() => {
    if (!invitacionVisible) return undefined;

    const alPulsar = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') irA(indice + 1);
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') irA(indice - 1);
    };

    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  }, [invitacionVisible, indice, irA]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [indice]);

  const alIniciarTactil = (e) => {
    inicioTactil.current = e.touches[0].clientX;
  };

  const alTerminarTactil = (e) => {
    if (inicioTactil.current === null) return;
    const dx = e.changedTouches[0].clientX - inicioTactil.current;
    inicioTactil.current = null;
    if (Math.abs(dx) > 50) irA(indice + (dx < 0 ? 1 : -1));
  };

  const variantes = {
    entra: (d) => ({ opacity: 0, x: d * desplazamiento }),
    visible: { opacity: 1, x: 0 },
    sale: (d) => ({ opacity: 0, x: -d * desplazamiento }),
  };

  return (
    <div className="app">
      <div className="fondo" aria-hidden="true" />

      <audio
        ref={audioRef}
        src="/music/cancion-especial.mp3"
        loop
        preload="auto"
        onPlay={() => setMusicaActiva(true)}
        onPause={() => setMusicaActiva(false)}
      />

      {musicaActiva && (
        <motion.button
          type="button"
          className="boton-musica"
          onClick={alternarMusica}
          aria-label="Pausar música"
          title="Pausar música"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          ♪
        </motion.button>
      )}

      {!musicaActiva && fase !== 'sobre' && (
        <motion.button
          type="button"
          className="boton-musica"
          onClick={alternarMusica}
          aria-label="Reproducir música"
          title="Reproducir música"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          ♫
        </motion.button>
      )}

      <AnimatePresence mode="wait">
        {fase === 'sobre' && (
          <motion.div
            key="sobre"
            className="sobre-pantalla"
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <Envelope onOpened={alAbrirSobre} />
          </motion.div>
        )}

        {fase === 'cruces' && (
          <motion.div
            key="cruces"
            className="cruces-pantalla"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <CrossTransition onDone={alTerminarCruces} />
          </motion.div>
        )}

        {fase === 'invitacion' && (
          <motion.div
            key="invitacion"
            className="invitacion"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: EASE }}
            onTouchStart={alIniciarTactil}
            onTouchEnd={alTerminarTactil}
          >
            <AnimatePresence mode="wait" custom={direccion}>
              <motion.section
                key={indice}
                className="seccion"
                custom={direccion}
                variants={variantes}
                initial="entra"
                animate="visible"
                exit="sale"
                transition={{ duration: 0.6, ease: EASE }}
              >
                <Seccion onVolver={() => irA(0)} />
              </motion.section>
            </AnimatePresence>

            <Navigation total={total} indice={indice} onIr={irA} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
