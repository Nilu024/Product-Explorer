import { createSlice } from '@reduxjs/toolkit';

const modalSlice = createSlice({
  name: 'modal',
  initialState: {
    open:        false,
    type:        null, // 'details' | 'order'
    productName: '',
  },
  reducers: {
    openModal(state, action) {
      // payload: { type: 'details'|'order', productName: string }
      state.open        = true;
      state.type        = action.payload.type;
      state.productName = action.payload.productName;
    },
    closeModal(state) {
      state.open        = false;
      state.type        = null;
      state.productName = '';
    },
  },
});

export const { openModal, closeModal } = modalSlice.actions;
export const selectModal = (s) => s.modal;
export default modalSlice.reducer;
