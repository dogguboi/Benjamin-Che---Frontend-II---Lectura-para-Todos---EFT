import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client';
import App from '../App';
import { crearStore } from '../store/store';
import { crearClienteApollo } from '../api/graphql';

const futuro = { v7_startTransition: true, v7_relativeSplatPath: true };

// Renderiza un componente con router, Redux y Apollo. Devuelve también el store para revisarlo.
export function renderConProveedores(ui, { store = crearStore() } = {}) {
  const resultado = render(
    <MemoryRouter future={futuro}>
      <Provider store={store}>
        <ApolloProvider client={crearClienteApollo()}>{ui}</ApolloProvider>
      </Provider>
    </MemoryRouter>
  );
  return { store, ...resultado };
}

// Renderiza la aplicación completa en una ruta
export function renderApp(ruta = '/') {
  return render(
    <MemoryRouter initialEntries={[ruta]} future={futuro}>
      <App store={crearStore()} client={crearClienteApollo()} />
    </MemoryRouter>
  );
}
