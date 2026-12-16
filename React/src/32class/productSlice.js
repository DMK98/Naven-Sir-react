import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
    products: []
};

const productsSlice = createSlice({
    name: 'forProducts',
    initialState,
    reducers: {
        setProducts:(state,action)=>{
        //    console.log("from set users:", action);
        state.products=action.payload;
           
        }
    }
});

export const fetchProductsFromApi = () => {
    return (dispatch, getState) => {
        axios.get('https://fakestoreapi.com/products')
            .then( response =>{               
                dispatch(setProducts(response.data));              
            })
            .catch(error=>{
                console.log(error);
            });
    }
}
export const {setProducts}=productsSlice.actions;
export default productsSlice.reducer;
