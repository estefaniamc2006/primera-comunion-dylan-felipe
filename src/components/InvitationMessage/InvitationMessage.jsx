import Reveal from '../AnimatedElements/Reveal.jsx';
import SideEntryImage from '../AnimatedElements/SideEntryImage.jsx';
import { invitation } from '../../data/invitationData.js';

// Sección 2 · Una invitación desde el corazón
export default function InvitationMessage() {
  const { invitacion } = invitation;

  return (
    <div className="seccion-contenido">
      <Reveal>
        <h2 className="titulo-seccion">{invitacion.titulo}</h2>
      </Reveal>

      <Reveal delay={0.2}>
        <p className="texto">{invitacion.texto}</p>
      </Reveal>

      <SideEntryImage
        className="ilustracion ilustracion-fusion"
        src={invitacion.ilustracion.src}
        alt={invitacion.ilustracion.alt}
        desde="izquierda"
        duracion={8}
      />
    </div>
  );
}
