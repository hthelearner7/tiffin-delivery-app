import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUser } from "../../services/authService";

const initialState = {
    user: null, // or {} if you want to use an object structure
    isAuthenticated: false,
    isLoading: false,
    error: null,
};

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
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUser.fulfilled, (state, action) => {
                // console.log("action", action);

                state.user = action.payload;
            })
            .addCase(fetchUser.rejected, (state, action) => {
                state.error = action.error.message;
            });
    },
});

export const { setUser, logoutUser, setLoading, setError } = userSlice.actions;
export default userSlice.reducer;
