import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    cart: [],
};

const cartSlice = createSlice({
    name: 'forProducts',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            console.log("from cart:", action.payload);     
            state.cart.push(action.payload);      

        },
        removeFromCart: (state, action) => {

        }
    }
});


export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
