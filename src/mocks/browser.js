import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// Service Worker que responde las peticiones del navegador con los handlers
export const worker = setupWorker(...handlers);
