import axios from "axios";
import { logoutUser, setLoading, setUser } from "../features/user/userSlice";
import store from "../store";
import { toast } from "react-toastify";

const API_URL = "http://localhost:4000/api/auth";
const dispatch = store.dispatch;

// 1. Sign Up API Call
export const signUp = async (userData) => {
    dispatch(setLoading(true));
    try {
        const response = await axios.post(`${API_URL}/signup`, userData, {
            withCredentials: true,
        });
        dispatch(setUser(response.data.user)); // Store user info in Redux
        return response.data;
    } catch (error) {
        console.log(error);
    } finally {
        dispatch(setLoading(false));
    }
};

// 2. Sign In API Call
export const signIn = async (userData) => {
    dispatch(setLoading(true));

    try {
        const response = await axios.post(`${API_URL}/signin`, userData, {
            withCredentials: true,
        });
        // const dispatch = store.dispatch;
        dispatch(setUser(response.data.user)); // Store user info in Redux
        if (response.status === 200) {
            toast.success("Signed in successfully.");
        }
        return response.data;
    } catch (error) {
        toast.error("Something went wrong during signin");
    } finally {
        dispatch(setLoading(false));
    }
};

// 3. Sign Out API Call
export const signOut = async () => {
    dispatch(setLoading(true));

    try {
        const response = await axios.get(`${API_URL}/signout`, {
            withCredentials: true,
        });

        if (response.status === 200) {
            toast.success("Signed out successfully.");
        }
        dispatch(logoutUser());
        return response.data;
    } catch (error) {
        toast.error("Something went wrong during signout");
    } finally {
        dispatch(setLoading(false));
    }
};

// 4. getUser API
export const getUser = async () => {
    try {
        const response = await axios.get(`${API_URL}/user`, {
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        throw (
            error.response.data.message ||
            "Something went wrong during getUserApiCall"
        );
    }
};
