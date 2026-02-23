import { createSlice } from "@reduxjs/toolkit";

const authslice = createSlice({
    name:"auth",
    initialState:{
        user: null,
    },
    reducers:{
        setUser:(state,action) => {
            state.user = action.payload
        },
        setClear:(state) => {
state.user = null
        }
    }
})

export const {setUser,setClear} = authslice.actions
export default authslice.reducer