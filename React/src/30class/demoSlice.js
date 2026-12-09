import { createSlice } from "@reduxjs/toolkit";

const initialState={
    count:0,
   
};
const demoSlice=createSlice({
    name:"fordemo",
    initialState,
    reducers:{
        inc:(state)=>{
            state.count=state.count+1;
        },
        dec:(state)=>{
            state.count=state.count-1;
        }
    }
});

export const{inc,dec}=demoSlice.actions;
export default demoSlice.reducer;