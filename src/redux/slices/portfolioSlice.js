import { createSlice } from "@reduxjs/toolkit";

const portfolioSlice = createSlice({
  name: "portfolio",
  initialState: {
    cash: 0,
    assets: [],
  },
  reducers: {
    addAssets: (state, action) => {
      state.assets.push(action.payload);
    },
    addCash: (state, action) => {
      state.cash = action.payload;
    },
  },
});

export const { addCash, addAssets } = portfolioSlice.actions;
export default portfolioSlice.reducer;
