import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client';
import AppRoutes from './routes/AppRoutes';

// El store de Redux y el cliente de Apollo llegan como props para que las pruebas usen los suyos
export default function App({ store, client }) {
  return (
    <Provider store={store}>
      <ApolloProvider client={client}>
        <AppRoutes />
      </ApolloProvider>
    </Provider>
  );
}
