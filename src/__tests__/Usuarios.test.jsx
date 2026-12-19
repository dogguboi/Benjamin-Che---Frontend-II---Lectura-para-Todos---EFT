// Pruebas de la página de usuarios (API REST)
import { screen, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { server } from '../test/server';
import Usuarios from '../pages/Usuarios';
import { renderConProveedores } from '../test/utils';

describe('Página Usuarios', () => {
  test('muestra "Cargando" y luego los 8 usuarios', async () => {
    renderConProveedores(<Usuarios />);

    expect(screen.getByText('Cargando usuarios...')).toBeInTheDocument();
    expect(await screen.findAllByTestId('usuario')).toHaveLength(8);
  });

  test('muestra los libros prestados de cada usuario con sus fechas', async () => {
    renderConProveedores(<Usuarios />);

    const camila = (await screen.findAllByTestId('usuario'))[0];
    expect(within(camila).getByRole('heading', { name: 'Camila Rojas' })).toBeInTheDocument();
    expect(within(camila).getAllByTestId('prestamo')).toHaveLength(3);
    expect(within(camila).getByText('Cien años de soledad')).toBeInTheDocument();
    expect(within(camila).getByText('Préstamo: 01-12-2026 · Devolución: 22-12-2026')).toBeInTheDocument();
  });

  test('muestra un mensaje si la API REST responde con error', async () => {
    server.use(http.get('*/api/usuarios', () => new HttpResponse(null, { status: 500 })));
    renderConProveedores(<Usuarios />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar los usuarios');
  });
});
