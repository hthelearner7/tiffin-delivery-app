import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/user/userSlice"; // Path to your slice

const store = configureStore({
    reducer: {
        user: userReducer,
    },
});

export default store;
