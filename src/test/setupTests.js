import '@testing-library/jest-dom';
import { server } from './server';

// MSW responde las peticiones REST y GraphQL durante las pruebas
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers()); // quita los cambios hechos con server.use()
afterAll(() => server.close());
