// Iconos de línea sencillos para la sección del evento.
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function Calendario({ className }) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

export function Reloj({ className }) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function Iglesia({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M12 2v4M10 4h4" />
      <path d="M6 22V11l6-5 6 5v11" />
      <path d="M10 22v-5h4v5" />
    </svg>
  );
}

export function Recepcion({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M8 3h8l-1 7a3 3 0 0 1-6 0z" />
      <path d="M12 13v7M9 21h6" />
    </svg>
  );
}
