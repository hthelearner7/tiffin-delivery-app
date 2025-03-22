import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUser } from "../../services/authService";
import { callGetAllServiceProviderApi } from "../../services/customerService";

const initialState = {
    user: null, // or {} if you want to use an object structure
    isAuthenticated: false,
    isLoading: false,
    serviceProviders: [],
    serviceProvidersLoaded: false,
    error: null,
    currentSubscriptions: [], //* this data is present only for the session. non-persistent data. not saved in the backend.
};

export const fetchProviders = createAsyncThunk(
    "providers/fetchProviders",
    async () => {
        return await callGetAllServiceProviderApi();
    }
);

export const fetchUser = createAsyncThunk("user/fetchUser", async () => {
    const response = await getUser();
    // console.log("user=> ", response?.user);

    return response.user;
});

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (state, action) => {
            // console.log("state.isAuth => ", state.isAuthenticated);

            state.isLoading = true;
            state.user = action.payload;
            state.isAuthenticated = true;
            state.isLoading = false;
            state.error = null;
        },
        logoutUser: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.serviceProviders = [];
        },
        setError: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        },
        setLoading: (state, action) => {
            // console.log("action", action);
            state.isLoading = action.payload;
        },
        subscribeToServiceProvider: (state, action) => {
            const { providerId, months, startDate } = action.payload;
            state.currentSubscriptions.push({
                providerId,
                months,
                startDate,
            });
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUser.fulfilled, (state, action) => {
                // console.log("action", action);
                state.user = action.payload;
            })
            .addCase(fetchUser.rejected, (state, action) => {
                state.error = action.error.message;
            })
            .addCase(fetchProviders.pending, (state) => {
                state.serviceProvidersLoaded = false;
                state.isLoading = true;
            })
            .addCase(fetchProviders.fulfilled, (state, action) => {
                console.log(action.payload);

                state.isLoading = false;
                state.serviceProviders = action.payload.providers;
                state.serviceProvidersLoaded = true;
            })
            .addCase(fetchProviders.rejected, (state, action) => {
                state.isLoading = false;
                state.serviceProvidersLoaded = true;
                state.error = action.error.message;
            });
    },
});

export const {
    setUser,
    logoutUser,
    setLoading,
    setError,
    subscribeToServiceProvider,
} = userSlice.actions;
export default userSlice.reducer;
