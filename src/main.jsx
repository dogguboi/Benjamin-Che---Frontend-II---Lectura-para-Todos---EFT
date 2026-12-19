import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { crearStore } from './store/store';
import { crearClienteApollo } from './api/graphql';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/700.css';
import '@fontsource/fraunces/800.css';
import './index.css';

// Activa el backend simulado (MSW) antes de mostrar la aplicación.
// Queda activo también en GitHub Pages, porque no hay un servidor real.
async function enableMocking() {
  const { worker } = await import('./mocks/browser');
  return worker.start({
    serviceWorker: { url: './mockServiceWorker.js' },
    onUnhandledRequest: 'bypass',
  });
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      {/* HashRouter evita errores 404 al recargar la página en GitHub Pages */}
      <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App store={crearStore()} client={crearClienteApollo()} />
      </HashRouter>
    </React.StrictMode>
  );
});
