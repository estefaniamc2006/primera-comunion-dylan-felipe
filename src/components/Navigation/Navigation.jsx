// Indicadores discretos y botones para recorrer la invitación.
export default function Navigation({ total, indice, onIr }) {
  return (
    <nav className="navegacion" aria-label="Navegación de la invitación">
      <button
        type="button"
        className="nav-btn"
        onClick={() => onIr(indice - 1)}
        disabled={indice === 0}
        aria-label="Sección anterior"
      >
        ‹
      </button>

      <div className="nav-puntos">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            type="button"
            className={`punto${i === indice ? ' activo' : ''}`}
            onClick={() => onIr(i)}
            aria-label={`Ir a la sección ${i + 1}`}
            aria-current={i === indice ? 'step' : undefined}
          />
        ))}
      </div>

      <button
        type="button"
        className="nav-btn"
        onClick={() => onIr(indice + 1)}
        disabled={indice === total - 1}
        aria-label="Sección siguiente"
      >
        ›
      </button>
    </nav>
  );
}
