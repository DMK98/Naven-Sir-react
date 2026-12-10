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
        },
        incByVal:(state,action)=>{
            // console.log(action.payload);
            state.count=state.count+action.payload;
            
        }
    }
});

// export const{inc,dec,incByVal}=demoSlice.actions;
export default demoSlice.reducer;