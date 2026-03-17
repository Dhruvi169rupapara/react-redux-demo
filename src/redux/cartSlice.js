import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    cartItems: localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : [],
}
console.log('cartItems-------', initialState.cartItems);

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addItem: (state, action) => {
            state.cartItems.push(action.payload);
            localStorage.setItem('cart', JSON.stringify(state.cartItems))
        },
        removeItem: (state, action) => {
            const cartData = state.cartItems.filter((item) => item.id !== action.payload.id);
            state.cartItems = cartData;
            localStorage.setItem('cart', JSON.stringify(cartData));
        },
        setCartItem: (state, action) => {
            state.cartItems = action.payload;
            localStorage.setItem('cart', JSON.stringify(state.cartItems));
        }
    }
})

export const {addItem, removeItem, setCartItem} = cartSlice.actions;

export default cartSlice.reducer;