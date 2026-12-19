import { formatearFecha } from '../utils/fechas';

// Un usuario con los libros que tiene en préstamo
export default function UsuarioCard({ usuario }) {
  return (
    <article data-testid="usuario" className="tarjeta">
      <h2 className="font-display text-xl font-extrabold">{usuario.nombre}</h2>
      <p className="text-sm text-marino-soft">{usuario.email}</p>

      {usuario.prestamos.length === 0 ? (
        <p className="mt-3 text-sm text-marino-soft">Sin préstamos activos.</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {usuario.prestamos.map((p) => (
            <li key={p.id} data-testid="prestamo" className="rounded-lg bg-fondo p-3 text-sm">
              <p className="font-bold">{p.libro.titulo}</p>
              <p>
                {p.libro.autor} · ISBN: {p.libro.isbn}
              </p>
              <p className="text-marino-soft">
                Préstamo: {formatearFecha(p.fechaPrestamo)} · Devolución: {formatearFecha(p.fechaDevolucion)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
