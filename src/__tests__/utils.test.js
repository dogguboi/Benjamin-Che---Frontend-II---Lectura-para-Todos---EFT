// Pruebas de las funciones de utils/ y del estado de Redux
import { formatearFecha } from '../utils/fechas';
import filtrosReducer, { seleccionarGenero } from '../store/filtrosSlice';
import { crearStore } from '../store/store';

describe('formatearFecha', () => {
  test('convierte "aaaa-mm-dd" a "dd-mm-aaaa"', () => {
    expect(formatearFecha('2026-12-22')).toBe('22-12-2026');
  });
});

describe('Redux: filtrosSlice', () => {
  test('el género inicial es Novela', () => {
    expect(filtrosReducer(undefined, { type: '@@INIT' })).toEqual({ genero: 'Novela' });
  });

  test('seleccionarGenero cambia el género', () => {
    expect(filtrosReducer({ genero: 'Novela' }, seleccionarGenero('Poesía'))).toEqual({ genero: 'Poesía' });
  });

  test('el store guarda el género elegido', () => {
    const store = crearStore();
    store.dispatch(seleccionarGenero('Misterio'));
    expect(store.getState().filtros.genero).toBe('Misterio');
  });
});
