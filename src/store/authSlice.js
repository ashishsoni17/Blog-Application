import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    status : false,   //currently user is not authenticated
    userData: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        // actions that will be performed
        
        login: (state, action) => {
            state.status = true;
            state.userData = action.payload;
        },
        logout: (state) => {
            state.status = false;
            state.userData = null;
        }
     }
})

export const {login, logout} = authSlice.actions;

export default authSlice.reducer;