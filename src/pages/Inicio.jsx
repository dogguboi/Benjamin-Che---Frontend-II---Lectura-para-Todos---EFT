import { Link } from 'react-router-dom';

export default function Inicio() {
  return (
    <section>
      <h1 className="font-display text-5xl font-extrabold">Lecturas para Todos</h1>
      <p className="mt-4 max-w-prose text-lg text-marino-soft">
        Consulta la disponibilidad de los libros por género y revisa qué libros tiene en préstamo cada usuario.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/libros" className="btn-primary px-6 py-3 text-base">
          Ver libros
        </Link>
        <Link to="/usuarios" className="btn-secondary px-6 py-3 text-base">
          Ver usuarios
        </Link>
      </div>
    </section>
  );
}
