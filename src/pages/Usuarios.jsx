import { useEffect, useState } from 'react';
import PageTitle from '../components/PageTitle';
import Cargando from '../components/Cargando';
import ErrorMensaje from '../components/ErrorMensaje';
import UsuarioCard from '../components/UsuarioCard';
import { urlApi } from '../api/rest';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // API REST: usuarios con sus préstamos
  useEffect(() => {
    fetch(urlApi('api/usuarios'))
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setUsuarios(data))
      .catch(() => setError('No pudimos cargar los usuarios. Inténtalo más tarde.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Cargando texto="Cargando usuarios..." />;
  if (error) return <ErrorMensaje mensaje={error} />;

  return (
    <>
      <PageTitle title="Usuarios" subtitle="Libros que cada usuario tiene en préstamo, con sus fechas." />
      <div className="grid gap-4 md:grid-cols-2">
        {usuarios.map((usuario) => (
          <UsuarioCard key={usuario.id} usuario={usuario} />
        ))}
      </div>
    </>
  );
}
