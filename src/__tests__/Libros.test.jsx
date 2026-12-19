// Pruebas de la página de libros: géneros por REST, libros por GraphQL y filtro guardado en Redux
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, http, HttpResponse } from 'msw';
import { server } from '../test/server';
import Libros from '../pages/Libros';
import { crearStore } from '../store/store';
import { seleccionarGenero } from '../store/filtrosSlice';
import { renderConProveedores } from '../test/utils';

describe('Página Libros', () => {
  test('carga los géneros (REST) y marca el género seleccionado', async () => {
    renderConProveedores(<Libros />);

    expect(screen.getByText('Cargando géneros...')).toBeInTheDocument();
    const filtro = await screen.findByLabelText('Filtrar por género');
    expect(within(filtro).getAllByRole('button')).toHaveLength(5);
    expect(screen.getByRole('button', { name: 'Novela' })).toHaveAttribute('aria-pressed', 'true');
  });

  test('muestra como máximo 10 libros por género (GraphQL)', async () => {
    renderConProveedores(<Libros />);

    expect(await screen.findAllByTestId('libro')).toHaveLength(10);
    expect(screen.getByTestId('conteo-libros')).toHaveTextContent('Mostrando 10 de 12 libros de Novela');
  });

  test('al elegir otro género guarda la opción en Redux y muestra sus libros', async () => {
    const { store } = renderConProveedores(<Libros />);
    await screen.findAllByTestId('libro');

    await userEvent.click(screen.getByRole('button', { name: 'Fantasía' }));

    expect(store.getState().filtros.genero).toBe('Fantasía');
    expect(await screen.findByRole('heading', { name: 'El hobbit' })).toBeInTheDocument();
    expect(screen.getAllByTestId('libro')).toHaveLength(5);
  });

  test('muestra las copias y los usuarios que tienen el libro prestado', async () => {
    renderConProveedores(<Libros />);

    const libros = await screen.findAllByTestId('libro');
    const cienAnios = libros[0];
    expect(within(cienAnios).getByText('Prestadas: 2')).toBeInTheDocument();
    expect(within(cienAnios).getByText('Disponibles: 2')).toBeInTheDocument();
    expect(within(cienAnios).getByText('Camila Rojas · devuelve el 22-12-2026')).toBeInTheDocument();
  });

  test('muestra el error de GraphQL si el género no existe', async () => {
    const store = crearStore();
    store.dispatch(seleccionarGenero('Terror'));
    renderConProveedores(<Libros />, { store });

    expect(await screen.findByRole('alert')).toHaveTextContent('El género «Terror» no existe.');
  });

  test('muestra un mensaje si no hay conexión con el servidor GraphQL', async () => {
    server.use(graphql.query('LibrosPorGenero', () => HttpResponse.error()));
    renderConProveedores(<Libros />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo conectar con el servidor.');
  });

  test('muestra un mensaje si la API REST de géneros falla', async () => {
    server.use(http.get('*/api/generos', () => new HttpResponse(null, { status: 500 })));
    renderConProveedores(<Libros />);

    expect(await screen.findByText('No pudimos cargar los géneros.')).toBeInTheDocument();
  });
});
