import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/user/userSlice"; // Path to your slice
import filterReducer from "./features/filters/filterSlice"; // Path to your slice
import serviceProviderReducer from "./features/service-providers/serviceProvidersSlice"; // Path to your slice

const store = configureStore({
    reducer: {
        filter: filterReducer,
        user: userReducer,
        serviceProvider: serviceProviderReducer,
    },
});

export default store;
