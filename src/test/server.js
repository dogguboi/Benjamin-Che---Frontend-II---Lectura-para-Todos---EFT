import { setupServer } from 'msw/node';
import { handlers } from '../mocks/handlers';

// Servidor MSW para las pruebas: usa los mismos handlers que la aplicación
export const server = setupServer(...handlers);
