import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Cargando from './Cargando';
import ErrorMensaje from './ErrorMensaje';
import { urlApi } from '../api/rest';
import { seleccionarGenero } from '../store/filtrosSlice';

// Botones de géneros (datos de la API REST). El género elegido se guarda en Redux.
export default function FiltroGeneros() {
  const [generos, setGeneros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const generoActual = useSelector((state) => state.filtros.genero);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(urlApi('api/generos'))
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setGeneros(data))
      .catch(() => setError('No pudimos cargar los géneros.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Cargando texto="Cargando géneros..." />;
  if (error) return <ErrorMensaje mensaje={error} />;

  return (
    <div className="flex flex-wrap gap-2" aria-label="Filtrar por género">
      {generos.map((genero) => (
        <button
          key={genero}
          type="button"
          aria-pressed={genero === generoActual}
          onClick={() => dispatch(seleccionarGenero(genero))}
          className={`rounded-full px-4 py-2 text-sm font-bold ${
            genero === generoActual ? 'bg-marino text-fondo' : 'bg-fondo-light text-marino hover:bg-menta-light'
          }`}
        >
          {genero}
        </button>
      ))}
    </div>
  );
}
