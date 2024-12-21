import {createSlice} from "@reduxjs/toolkit";
import {changePassword, fetchUser, registerUser} from "../api/accountActions";

const tokenSlice=createSlice({
    name:"token",
    initialState:"",
    reducers:{
        deleteToken:(state) =>{
            return "";
        }
    },
    extraReducers:builder => {
        builder
            .addCase(registerUser.fulfilled,(state, action)=>{
                return action.payload.token
            })
            .addCase(fetchUser.fulfilled,(state, action)=>{
                    return action.payload.token
            })
            .addCase(changePassword.fulfilled,(state, action)=>{
                return action.payload
            })
    }
})
export const {deleteToken} =tokenSlice.actions
export default tokenSlice.reducer
