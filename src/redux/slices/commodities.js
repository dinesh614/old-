import { createSlice } from "@reduxjs/toolkit";

const commodities = createSlice({
    name: "commodities",
    initialState:{
    goldbees :0,
    silverbees: 0,
    },
    reducers:{
        addGoldbees : (state, actions) =>{
            state.goldbees = actions.payload;
        },
        addSilverbees:(state, actions) =>{
            state.silverbees = actions.payload;
        }
    }
});

export const {addGoldbees, addSilverbees} = commodities.actions;
export default commodities.reducer;