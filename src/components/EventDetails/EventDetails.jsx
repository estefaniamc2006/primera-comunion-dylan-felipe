import Reveal from '../AnimatedElements/Reveal.jsx';
import { Calendario, Reloj, Iglesia, Recepcion } from './Icons.jsx';
import { invitation } from '../../data/invitationData.js';

// Sección 3 · El gran día
export default function EventDetails() {
  const { evento } = invitation;

  return (
    <div className="seccion-contenido">
      <Reveal>
        <h2 className="titulo-seccion">{evento.titulo}</h2>
      </Reveal>

      <Reveal delay={0.15}>
        <p className="texto">{evento.mensajeIntroductorio}</p>
      </Reveal>

      <Reveal delay={0.3}>
        <div className="fecha">
          <Calendario className="fecha-icono" />
          <span className="fecha-dia-semana">{evento.fecha.diaSemana}</span>
          <span className="fecha-numero">{evento.fecha.dia}</span>
          <span className="fecha-mes">{evento.fecha.mesAnio}</span>
        </div>
      </Reveal>

      <Reveal delay={0.45}>
        <div className="grid-eventos">
          <article className="tarjeta-evento">
            <h3 className="evento-subtitulo">Ceremonia</h3>

            <div className="dato">
              <Reloj className="dato-icono" />
              <div>
                <span className="dato-etiqueta">Hora de la ceremonia</span>
                <span className="dato-valor">{evento.ceremonia.hora}</span>
              </div>
            </div>

            <div className="dato">
              <Iglesia className="dato-icono" />
              <div>
                <span className="dato-etiqueta">Lugar de la ceremonia</span>
                <span className="dato-valor">{evento.ceremonia.lugar}</span>
                <span className="dato-detalle">{evento.ceremonia.ciudad}</span>
              </div>
            </div>
          </article>

          <article className="tarjeta-evento">
            <h3 className="evento-subtitulo">Recepción</h3>

            <div className="dato">
              <Reloj className="dato-icono" />
              <div>
                <span className="dato-etiqueta">Hora de recepción</span>
                <span className="dato-valor">{evento.recepcion.hora}</span>
              </div>
            </div>

            <div className="dato">
              <Recepcion className="dato-icono" />
              <div>
                <span className="dato-etiqueta">Lugar de recepción</span>
                <span className="dato-valor">{evento.recepcion.lugar}</span>
                <span className="dato-detalle">{evento.recepcion.ciudad}</span>
              </div>
            </div>
          </article>
        </div>
      </Reveal>
    </div>
  );
}
