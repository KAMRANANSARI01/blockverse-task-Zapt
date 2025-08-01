import { createSlice } from "@reduxjs/toolkit";

interface initialStateType{
    isRegister: boolean;
}

const initialState :initialStateType= {
    isRegister: true
}

const uiSlice = createSlice({
    name: "uiSlice",
    initialState: initialState,
    reducers: {
        OnSetRegister:(state , action) => {
            state.isRegister = action.payload;
        }
    }
})

export const { OnSetRegister } = uiSlice.actions;
export const uiSliceReducer = uiSlice.reducer;
//ui