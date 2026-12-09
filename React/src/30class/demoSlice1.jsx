import { createSlice } from "@reduxjs/toolkit";
const initialState={
    count:0,
    country:"india",
    records:[
        {roll:1001,name:'amit'},
        {roll:1002,name:'sumit'},
        {roll:1003,name:'rahul'},
        {roll:1004,name:'rohan'},
        
    ]
};
const demoSlice=createSlice({
    name:"fordemo",
    initialState,
    reducers:{

    }
});

export default demoSlice.reducer;