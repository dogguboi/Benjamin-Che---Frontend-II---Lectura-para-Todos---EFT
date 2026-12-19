import { NavLink } from 'react-router-dom';

// Enlace activo en aqua; los demás en color claro sobre la barra marino
const claseEnlace = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-bold ${isActive ? 'bg-aqua text-marino' : 'text-fondo hover:bg-white/10'}`;

export default function Navbar() {
  return (
    <header className="bg-marino">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
        <span className="mr-auto w-full font-display text-xl font-extrabold text-fondo sm:w-auto">Lecturas para Todos</span>
        <NavLink to="/" end className={claseEnlace}>
          Inicio
        </NavLink>
        <NavLink to="/libros" className={claseEnlace}>
          Libros
        </NavLink>
        <NavLink to="/usuarios" className={claseEnlace}>
          Usuarios
        </NavLink>
      </nav>
    </header>
  );
}
