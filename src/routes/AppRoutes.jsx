import { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';

// Lazy loading: cada página se descarga solo cuando el usuario la visita.
const Inicio = lazy(() => import('../pages/Inicio'));
const Libros = lazy(() => import('../pages/Libros'));
const Usuarios = lazy(() => import('../pages/Usuarios'));
const NotFound = lazy(() => import('../pages/NotFound'));

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="libros" element={<Libros />} />
        <Route path="usuarios" element={<Usuarios />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
