import Reveal from '../AnimatedElements/Reveal.jsx';
import GoldParticles from '../AnimatedElements/GoldParticles.jsx';
import { invitation } from '../../data/invitationData.js';

// Sección 6 · Cierre de la invitación
export default function Closing({ onVolver }) {
  const { cierre } = invitation;

  return (
    <div className="seccion-contenido">
      <GoldParticles cantidad={16} />

      <Reveal>
        <p className="texto">{cierre.mensaje}</p>
      </Reveal>

      <Reveal delay={0.3}>
        <p className="firma">{cierre.despedida}</p>
      </Reveal>

      <Reveal delay={0.5}>
        <button type="button" className="boton-secundario" onClick={onVolver}>
          Volver al inicio
        </button>
      </Reveal>
    </div>
  );
}
