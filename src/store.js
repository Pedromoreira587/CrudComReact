import { configureStore, createSlice } from '@reduxjs/toolkit';

const inicial = JSON.parse(localStorage.getItem('nextprint_fila')) || [
  { id: 1, peca: 'Litofania Personalizada 159mm', filamento: 'PLA Branco (AD5X)', status: 'Imprimindo' },
  { id: 2, peca: 'Painel Honeycomb Storage Wall', filamento: 'PETG Preto', status: 'Na Fila' }
];

const filaSlice = createSlice({
  name: 'fila',
  initialState: inicial,
  reducers: {
    adicionarPeca: (state, action) => {
      state.unshift({ id: Date.now(), ...action.payload });
      localStorage.setItem('nextprint_fila', JSON.stringify(state));
    },
    editarPeca: (state, action) => {
      const idx = state.findIndex(item => item.id === action.payload.id);
      if (idx !== -1) state[idx] = action.payload;
      localStorage.setItem('nextprint_fila', JSON.stringify(state));
    },
    removerPeca: (state, action) => {
      const novaLista = state.filter(item => item.id !== action.payload);
      localStorage.setItem('nextprint_fila', JSON.stringify(novaLista));
      return novaLista;
    }
  }
});

export const { adicionarPeca, editarPeca, removerPeca } = filaSlice.actions;
export const store = configureStore({ reducer: { fila: filaSlice.reducer } });
