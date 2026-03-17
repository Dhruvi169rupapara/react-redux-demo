import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";

const initialState = {
    productLoading: false,
    product: [],
    error: null,
}

export const getAllProducts = createAsyncThunk('getAllProducts', async() => {
    const resp = await fetch('https://dummyjson.com/products');
    const jsonRes = await resp.json();
    console.log('jsonRes-----', jsonRes);
    return jsonRes;
})

const productSlice = createSlice ({
    name: 'productSlice',
    initialState,
    extraReducers:(builder) => {
        builder.addCase(getAllProducts.fulfilled, (state, action) => {
            state.product = action.payload.products;
        })
    }
})

export default productSlice.reducer;