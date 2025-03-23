import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/user/userSlice"; // Path to your slice
import filterReducer from "./features/filters/filterSlice"; // Path to your slice

const store = configureStore({
    reducer: {
        filter: filterReducer,
        user: userReducer,
    },
});

export default store;
