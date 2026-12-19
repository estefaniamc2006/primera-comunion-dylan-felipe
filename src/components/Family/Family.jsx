import Reveal from '../AnimatedElements/Reveal.jsx';
import { invitation } from '../../data/invitationData.js';

// Sección 4 · Las personas especiales
export default function Family() {
  const { familia } = invitation;

  return (
    <div className="seccion-contenido">
      <Reveal>
        <h2 className="titulo-seccion">{familia.titulo}</h2>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="bloque-familia">
          <h3>Mis padres</h3>
          {familia.padres.map((nombre) => (
            <p key={nombre}>{nombre}</p>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.35}>
        <div className="bloque-familia">
          <h3>Mis padrinos</h3>
          {familia.padrinos.map((nombre) => (
            <p key={nombre}>{nombre}</p>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.5}>
        <blockquote className="agradecimiento">{familia.agradecimiento}</blockquote>
      </Reveal>
    </div>
  );
}
