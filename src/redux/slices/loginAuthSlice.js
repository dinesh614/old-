import { createSlice } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";

const authToken = localStorage.getItem("token");
let user = null;
let token = null;
let isAuthenticated = false;

if(authToken){
    token = authToken;
     const decoded = jwtDecode(authToken);
     user = decoded.name;
     isAuthenticated = true;
}

const initialState = {
        user: user,
        token: token,
        isAuthenticated: isAuthenticated,
    }

const loginAuth = createSlice({
    name: "login",
    initialState,
    reducers:{

        loginSuccess:(state, action) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;
        },
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.token = null;
            localStorage.removeItem("token");
        },

        restoreLogin: (state, action) => {
            //console.log("Restoring login with token:", action.payload.token);
            state.isAuthenticated = true;
            state.token = action.payload.token;
        }
    }
})

export const {restoreLogin, logout, loginSuccess} = loginAuth.actions;
export default loginAuth.reducer;