import { useSelector } from 'react-redux';
import { useQuery } from '@apollo/client';
import Cargando from './Cargando';
import ErrorMensaje from './ErrorMensaje';
import LibroCard from './LibroCard';
import { LIBROS_POR_GENERO } from '../api/graphql';

export const MAX_LIBROS_POR_GENERO = 10;

// Libros del género elegido (datos de la API GraphQL)
export default function ListaLibros() {
  const genero = useSelector((state) => state.filtros.genero);
  const { data, loading, error } = useQuery(LIBROS_POR_GENERO, { variables: { genero } });

  if (loading) return <Cargando texto="Cargando libros..." />;
  if (error) {
    // Si el servidor GraphQL envía un mensaje se muestra; si no, es un problema de conexión
    const mensaje = error.graphQLErrors.length > 0 ? error.graphQLErrors[0].message : 'No se pudo conectar con el servidor.';
    return <ErrorMensaje mensaje={mensaje} />;
  }

  const visibles = data.libros.slice(0, MAX_LIBROS_POR_GENERO);

  return (
    <>
      <p className="mb-4 text-sm text-marino-soft" data-testid="conteo-libros">
        Mostrando {visibles.length} de {data.libros.length} libros de {genero} (máximo {MAX_LIBROS_POR_GENERO} por género)
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((libro) => (
          <LibroCard key={libro.id} libro={libro} />
        ))}
      </div>
    </>
  );
}
