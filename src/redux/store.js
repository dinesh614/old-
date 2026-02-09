import { configureStore } from "@reduxjs/toolkit";
import portfolioReducer from './slices/portfolioSlice';
import loginAuthReducer from './slices/loginAuthSlice';

//pages
import commoditiesReducer from './slices/commodities';


export const store = configureStore(
    {
        reducer :{
            portfolio : portfolioReducer,
            loginAuth : loginAuthReducer,
            commodities: commoditiesReducer,
        }
    }
);