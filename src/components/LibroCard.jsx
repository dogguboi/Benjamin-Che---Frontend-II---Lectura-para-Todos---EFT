import { formatearFecha } from '../utils/fechas';

// Un libro con sus copias y los usuarios que lo tienen prestado
export default function LibroCard({ libro }) {
  return (
    <article data-testid="libro" className="tarjeta flex flex-col">
      <h2 className="font-display text-xl font-extrabold">{libro.titulo}</h2>
      <p className="text-sm text-marino-soft">{libro.autor}</p>
      <p className="mt-1 text-xs text-marino-soft">ISBN: {libro.isbn}</p>

      <p className="mt-3 flex flex-wrap gap-2 text-sm">
        <span className="rounded-full bg-fondo px-2.5 py-1 font-bold">Prestadas: {libro.copiasPrestadas}</span>
        <span
          className={`rounded-full px-2.5 py-1 font-bold ${
            libro.copiasDisponibles === 0 ? 'bg-alerta-light text-alerta' : 'bg-menta-light text-menta-dark'
          }`}
        >
          Disponibles: {libro.copiasDisponibles}
        </span>
      </p>

      <div className="mt-3 border-t border-marino/10 pt-3 text-sm">
        <p className="font-bold">Prestado a:</p>
        {libro.prestamos.length === 0 ? (
          <p className="text-marino-soft">Ninguna copia prestada.</p>
        ) : (
          <ul>
            {libro.prestamos.map((p) => (
              <li key={p.id}>
                {p.usuario.nombre} · devuelve el {formatearFecha(p.fechaDevolucion)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
