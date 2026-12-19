// Pruebas de la aplicación completa: rutas, Redux, REST y GraphQL juntos
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from '../test/utils';

describe('Aplicación', () => {
  test('navega entre páginas y mantiene el género elegido (Redux)', async () => {
    renderApp('/');

    await userEvent.click(await screen.findByRole('link', { name: 'Ver libros' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Poesía' }));
    expect(await screen.findByRole('heading', { name: 'Altazor' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: 'Usuarios' }));
    expect(await screen.findByRole('heading', { name: 'Usuarios' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: 'Libros' }));
    expect(await screen.findByTestId('conteo-libros')).toHaveTextContent('libros de Poesía');
  });

  test('una ruta inexistente muestra la página 404', async () => {
    renderApp('/no-existe');

    expect(await screen.findByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Volver al inicio' }));
    expect(await screen.findByRole('heading', { name: 'Lecturas para Todos', level: 1 })).toBeInTheDocument();
  });
});
