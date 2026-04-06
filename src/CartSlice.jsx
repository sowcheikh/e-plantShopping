import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [
        {
            img: "https://pixabay.com/images/download/business-20031_640.jpg",
            name: "Projectors",
            cost: 200,
            quantity: 0,
        },
        {
            img: "https://pixabay.com/images/download/business-20031_640.jpg",
            name: "Projectors",
            cost: 200,
            quantity: 0,
        },
        {
            img: "https://pixabay.com/images/download/business-20031_640.jpg",
            name: "Projectors",
            cost: 200,
            quantity: 0,
        },
        
    ], // Initialize items as an empty array
  },
  reducers: {
    addItem: (state, action) => {
        const { name, img, cost } = action.payload;
        const existingItem = state.items.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            state.items.push({ name, img, cost, quantity: 1 });
        }

    },
    removeItem: (state, action) => {
        state.items = state.items.filter(item => item.name !== action.payload);

    },
    updateQuantity: (state, action) => {
        const { name, quantity } = action.payload;
        const itemToUpdate = state.items.find(item => item.name === name);
        if (itemToUpdate) {
        itemToUpdate.quantity = quantity;
        }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
