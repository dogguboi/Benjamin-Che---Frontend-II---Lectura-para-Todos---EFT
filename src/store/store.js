import { configureStore } from '@reduxjs/toolkit';
import filtrosReducer from './filtrosSlice';

// Crea el store de Redux. Es una función para que cada prueba use uno nuevo.
export const crearStore = () =>
  configureStore({
    reducer: { filtros: filtrosReducer },
  });
