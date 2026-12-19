import { http, graphql, HttpResponse, delay } from 'msw';
import { generos, libros, prestamos, usuarios } from './data';

const buscarLibro = (id) => libros.find((l) => l.id === id);
const buscarUsuario = (id) => usuarios.find((u) => u.id === id);

export const handlers = [
  // ---------- REST ----------
  // "*/" permite que funcione también en una subcarpeta (GitHub Pages)

  // Géneros literarios disponibles para el filtro
  http.get('*/api/generos', async () => {
    await delay(); // simula el tiempo de respuesta de un servidor
    return HttpResponse.json(generos);
  }),

  // Usuarios con los libros que tienen en préstamo
  http.get('*/api/usuarios', async () => {
    await delay();
    const respuesta = usuarios.map((usuario) => ({
      ...usuario,
      prestamos: prestamos
        .filter((p) => p.usuarioId === usuario.id)
        .map((p) => {
          const { titulo, autor, isbn } = buscarLibro(p.libroId);
          return { id: p.id, fechaPrestamo: p.fechaPrestamo, fechaDevolucion: p.fechaDevolucion, libro: { titulo, autor, isbn } };
        }),
    }));
    return HttpResponse.json(respuesta);
  }),

  // ---------- GraphQL ----------
  // Libros de un género con sus copias y los usuarios que las tienen prestadas
  graphql.query('LibrosPorGenero', async ({ variables }) => {
    await delay();
    if (!generos.includes(variables.genero)) {
      return HttpResponse.json({ errors: [{ message: `El género «${variables.genero}» no existe.` }] });
    }

    const resultado = libros
      .filter((l) => l.genero === variables.genero)
      .map((l) => {
        const prestamosLibro = prestamos.filter((p) => p.libroId === l.id);
        return {
          __typename: 'Libro',
          id: l.id,
          titulo: l.titulo,
          autor: l.autor,
          isbn: l.isbn,
          copiasPrestadas: prestamosLibro.length,
          copiasDisponibles: l.copias - prestamosLibro.length,
          prestamos: prestamosLibro.map((p) => ({
            __typename: 'Prestamo',
            id: p.id,
            fechaPrestamo: p.fechaPrestamo,
            fechaDevolucion: p.fechaDevolucion,
            usuario: { __typename: 'Usuario', id: p.usuarioId, nombre: buscarUsuario(p.usuarioId).nombre },
          })),
        };
      });

    return HttpResponse.json({ data: { libros: resultado } });
  }),
];
