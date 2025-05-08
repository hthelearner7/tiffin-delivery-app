import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { callGetAllServiceProviderApi } from "../../services/customerService";

// Async thunk to fetch all service providers
export const fetchProviders = createAsyncThunk(
    "serviceProvider/fetchProviders",
    async () => {
        return await callGetAllServiceProviderApi();
    }
);

const serviceProviderSlice = createSlice({
    name: "serviceProvider",
    initialState: {
        serviceProviders: [],
        serviceProvidersLoaded: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProviders.pending, (state) => {
                state.serviceProvidersLoaded = false;
            })
            .addCase(fetchProviders.fulfilled, (state, action) => {
                state.serviceProviders = action.payload.providers;
                state.serviceProvidersLoaded = true;
            })
            .addCase(fetchProviders.rejected, (state, action) => {
                state.serviceProvidersLoaded = true;
                state.error = action.error.message;
            });
    },
});

export default serviceProviderSlice.reducer;
