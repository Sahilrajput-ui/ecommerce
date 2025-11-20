import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    
    addToCart: (state, action) => {
      const itemToAdd = action.payload;
      const index = state.items.findIndex((item) => item.id === itemToAdd.id);

      if (index === -1) {
        state.items.push({ ...itemToAdd, quantity: 1 });
      } else {
        state.items[index].quantity += 1;
      }
    },

  
    removeFromCart: (state, action) => {
      const idToRemove = action.payload; 
      const index = state.items.findIndex((item) => item.id === idToRemove);

      if (index !== -1) {
      
        if (state.items[index].quantity > 1) {
          state.items[index].quantity -= 1;
        } else {
         
          state.items.splice(index, 1);
        }
      }
    },
  },
});


export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
