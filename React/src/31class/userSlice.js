import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
    users: []
};

const userSlice = createSlice({
    name: 'forusers',
    initialState,
    reducers: {
        setUsers:(state,action)=>{
        //    console.log("from set users:", action);
        state.users=action.payload;
           
        }
    }
});

export const fetchUsersFromApi = () => {
    return (dispatch, getState) => {
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then( response =>{
                console.log(response.data);  
                dispatch(setUsers(response.data));              
            })
            .catch(function (error) {
                console.log(error);
            });
    }
}
export const {setUsers}=userSlice.actions;
export default userSlice.reducer;
