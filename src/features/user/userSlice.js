import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUser } from "../../services/authService";
import { getServiceProviderUser } from "../../services/serviceProviderService";
import { callDeliveryGetUserApi } from "../../services/deliveryPartnerService";

const initialState = {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
    currentSubscriptions: [], //* this data is present only for the session. non-persistent data. not saved in the backend.
};

export const fetchUser = createAsyncThunk("user/fetchUser", async () => {
    const response = await getUser();
    return response.user;
});

export const fetchServiceProviderUser = createAsyncThunk(
    "user/fetchServiceProviderUser",
    async () => {
        const response = await getServiceProviderUser();
        console.log("response", response);
        return response.user;
    }
);

export const fetchDeliveryPartnerUser = createAsyncThunk(
    "user/fetchDeliveryPartnerUser",
    async () => {
        const response = await callDeliveryGetUserApi();
        console.log("response", response);
        return response;
    }
);

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (state, action) => {
            // console.log("state.isAuth => ", state.isAuthenticated);
            console.log("setuser", action.payload);

            state.isLoading = true;
            state.user = action.payload;
            state.isAuthenticated = true;
            state.isLoading = false;
            state.error = null;
        },
        logoutUser: (state) => {
            state.user = null;
            state.isAuthenticated = false;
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
        updateDayOffEnabledOn(state, action) {
            if (state.user) {
                state.user.dayOffEnabledOn = action.payload;
            }
        },
    },
    extraReducers: (builder) => {
        builder

            .addCase(fetchUser.fulfilled, (state, action) => {
                console.log("action", action);
                state.user = action.payload;
            })
            .addCase(fetchUser.rejected, (state, action) => {
                state.isAuthenticated = false;
                state.error = action.error.message;
            })

            .addCase(fetchServiceProviderUser.fulfilled, (state, action) => {
                console.log("action", action);
                state.user = action.payload;
                state.isAuthenticated = true;
                state.isLoading = false;
            })
            .addCase(fetchServiceProviderUser.rejected, (state, action) => {
                state.isAuthenticated = false;
                state.error = action.error.message;
            })

            .addCase(fetchDeliveryPartnerUser.fulfilled, (state, action) => {
                console.log("action", action);
                state.user = action.payload;
                state.isAuthenticated = true;
                state.isLoading = false;
            })
            .addCase(fetchDeliveryPartnerUser.rejected, (state, action) => {
                state.isAuthenticated = false;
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
    updateDayOffEnabledOn,
} = userSlice.actions;
export default userSlice.reducer;
