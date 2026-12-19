import Reveal from '../AnimatedElements/Reveal.jsx';
import { invitation } from '../../data/invitationData.js';

// Sección 1 · El protagonista
export default function Hero() {
  const { hero } = invitation;

  return (
    <div className="seccion-contenido">
      <Reveal>
        <h1 className="titulo-principal">{hero.titulo}</h1>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="marco-foto">
          <img src={hero.foto.src} alt={hero.foto.alt} />
        </div>
      </Reveal>

      <Reveal delay={0.4}>
        <p className="nombre">{hero.nombre}</p>
      </Reveal>

      <Reveal delay={0.6}>
        <blockquote className="mensaje-destacado">{hero.mensaje}</blockquote>
      </Reveal>
    </div>
  );
}
