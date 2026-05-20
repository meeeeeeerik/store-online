import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      const item = state.cart.find((p) => p.id === action.payload.id);
      if (item) {
        item.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    removeProduct: (state, action) => {
      const item = state.cart.find((p) => p.id === action.payload);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.cart = state.cart.filter((p) => p.id !== action.payload);
        }
      }
    },
    removeProductImmediately: (state, action) => {
      state.cart = state.cart.filter((p) => p.id !== action.payload);
    },
    removeAllProduct: (state) => {
      state.cart = initialState.cart;
    },
  },
});

export const {
  addProduct,
  removeProduct,
  removeAllProduct,
  removeProductImmediately,
} = cartSlice.actions;

export const cartReducer = cartSlice.reducer;
