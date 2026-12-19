import { createSlice } from '@reduxjs/toolkit';

// Estado del filtro de libros: el género elegido se mantiene al cambiar de página
const filtrosSlice = createSlice({
  name: 'filtros',
  initialState: { genero: 'Novela' },
  reducers: {
    seleccionarGenero(state, action) {
      state.genero = action.payload;
    },
  },
});

export const { seleccionarGenero } = filtrosSlice.actions;
export default filtrosSlice.reducer;
