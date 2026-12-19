import PageTitle from '../components/PageTitle';
import FiltroGeneros from '../components/FiltroGeneros';
import ListaLibros from '../components/ListaLibros';

export default function Libros() {
  return (
    <>
      <PageTitle title="Libros por género" subtitle="Elige un género para ver sus libros, copias disponibles y préstamos." />
      <FiltroGeneros />
      <div className="mt-6">
        <ListaLibros />
      </div>
    </>
  );
}
