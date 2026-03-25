import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],      // [{ product, quantity, unitPrice }]
    paymentType: 'CASH',
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((i) => i.product.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ product, quantity: 1, unitPrice: product.sellingPrice });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.product.id !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find((i) => i.product.id === productId);
      if (item) {
        item.quantity = Math.max(1, quantity);
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.paymentType = 'CASH';
    },
    setPaymentType: (state, action) => {
      state.paymentType = action.payload;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, setPaymentType } =
  cartSlice.actions;
export default cartSlice.reducer;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
export const selectCartItemCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectPaymentType = (state) => state.cart.paymentType;
