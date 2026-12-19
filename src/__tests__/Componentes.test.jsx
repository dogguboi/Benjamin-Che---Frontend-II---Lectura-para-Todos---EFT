// Pruebas de las tarjetas de libro y de usuario
import { render, screen } from '@testing-library/react';
import LibroCard from '../components/LibroCard';
import UsuarioCard from '../components/UsuarioCard';

describe('LibroCard', () => {
  const rayuela = {
    id: 3,
    titulo: 'Rayuela',
    autor: 'Julio Cortázar',
    isbn: '978-956-12-0003-3',
    copiasPrestadas: 2,
    copiasDisponibles: 0,
    prestamos: [
      { id: 3, fechaPrestamo: '2026-12-10', fechaDevolucion: '2026-12-31', usuario: { id: 1, nombre: 'Camila Rojas' } },
      { id: 4, fechaPrestamo: '2026-12-11', fechaDevolucion: '2027-01-01', usuario: { id: 4, nombre: 'Benjamín Soto' } },
    ],
  };

  test('muestra título, autor, ISBN y copias prestadas y disponibles', () => {
    render(<LibroCard libro={rayuela} />);

    expect(screen.getByRole('heading', { name: 'Rayuela' })).toBeInTheDocument();
    expect(screen.getByText('Julio Cortázar')).toBeInTheDocument();
    expect(screen.getByText('ISBN: 978-956-12-0003-3')).toBeInTheDocument();
    expect(screen.getByText('Prestadas: 2')).toBeInTheDocument();
    expect(screen.getByText('Disponibles: 0')).toHaveClass('text-alerta'); // sin copias: en rojo
  });

  test('muestra quién tiene cada copia y cuándo la devuelve', () => {
    render(<LibroCard libro={rayuela} />);

    expect(screen.getByText('Camila Rojas · devuelve el 31-12-2026')).toBeInTheDocument();
    expect(screen.getByText('Benjamín Soto · devuelve el 01-01-2027')).toBeInTheDocument();
  });

  test('avisa cuando ninguna copia está prestada', () => {
    render(<LibroCard libro={{ ...rayuela, copiasPrestadas: 0, copiasDisponibles: 2, prestamos: [] }} />);

    expect(screen.getByText('Ninguna copia prestada.')).toBeInTheDocument();
    expect(screen.getByText('Disponibles: 2')).toHaveClass('text-menta-dark');
  });
});

describe('UsuarioCard', () => {
  test('muestra el usuario con el libro prestado y las fechas', () => {
    const usuario = {
      id: 2,
      nombre: 'Matías González',
      email: 'matias.gonzalez@correo.cl',
      prestamos: [
        {
          id: 5,
          fechaPrestamo: '2026-12-02',
          fechaDevolucion: '2026-12-23',
          libro: { titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes', isbn: '978-956-12-0005-5' },
        },
      ],
    };
    render(<UsuarioCard usuario={usuario} />);

    expect(screen.getByRole('heading', { name: 'Matías González' })).toBeInTheDocument();
    expect(screen.getByText('Don Quijote de la Mancha')).toBeInTheDocument();
    expect(screen.getByText('Miguel de Cervantes · ISBN: 978-956-12-0005-5')).toBeInTheDocument();
    expect(screen.getByText('Préstamo: 02-12-2026 · Devolución: 23-12-2026')).toBeInTheDocument();
  });

  test('avisa cuando el usuario no tiene préstamos', () => {
    render(<UsuarioCard usuario={{ id: 8, nombre: 'Joaquín Silva', email: 'joaquin.silva@correo.cl', prestamos: [] }} />);
    expect(screen.getByText('Sin préstamos activos.')).toBeInTheDocument();
  });
});
