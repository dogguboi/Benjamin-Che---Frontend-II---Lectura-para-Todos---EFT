import { ApolloClient, HttpLink, InMemoryCache, gql } from '@apollo/client';
import { urlApi } from './rest';

// Crea el cliente de Apollo. Es una función para que cada prueba use un cliente nuevo.
export const crearClienteApollo = () =>
  new ApolloClient({
    link: new HttpLink({ uri: () => urlApi('graphql') }),
    cache: new InMemoryCache(),
  });

export const LIBROS_POR_GENERO = gql`
  query LibrosPorGenero($genero: String!) {
    libros(genero: $genero) {
      id
      titulo
      autor
      isbn
      copiasPrestadas
      copiasDisponibles
      prestamos {
        id
        fechaPrestamo
        fechaDevolucion
        usuario {
          id
          nombre
        }
      }
    }
  }
`;
