import { createSlice } from "@reduxjs/toolkit";
const initialState={
    users:[
        {name:'manish',age:21,email:"abc@gmail.com"},
        {name:'vijay',age:23,email:"vijay@gmail.com"},
        {name:'suresh',age:24,email:"suresh@gmail.com"},
    ]
};

const userSlice=createSlice({
    name:'forusers',
    initialState,
    reducers:{

    }
});

export default userSlice.reducer;
