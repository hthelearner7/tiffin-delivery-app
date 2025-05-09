import axios from "axios";
import { toast } from "react-toastify";
// import store from "../store";
import { logoutUser, setLoading, setUser } from "../features/user/userSlice";

// 1. createServiceProvider API
const API_URL = "http://localhost:4000/api/service-provider";
// const dispatch = store.dispatch;
export const callRegisterServiceProviderApi = async (
    serviceProviderData,
    dispatch
) => {
    dispatch(setLoading(true));

    try {
        const response = await axios.post(
            `${API_URL}/signUp`,
            serviceProviderData,
            {
                withCredentials: true,
            }
        );
        dispatch(setUser(response.data.serviceProvider)); // Store user info in Redux

        return response.data;
    } catch (error) {
        throw (
            error.response.data.message ||
            "Something went wrong during callRegisterServiceProviderApi"
        );
    } finally {
        dispatch(setLoading(false));
    }
};
export const callLogInServiceProviderApi = async (
    serviceProviderData,
    dispatch
) => {
    dispatch(setLoading(true));

    try {
        const response = await axios.post(
            `${API_URL}/signIn`,
            serviceProviderData,
            {
                withCredentials: true,
            }
        );
        console.log("res", response.data.serviceProvider);

        dispatch(setUser(response.data.serviceProvider));

        if (response.status === 200) {
            toast.success("Signed in successfully.");
        }

        return response.data;
    } catch (error) {
        toast.error("Something went wrong during signin");
        throw (
            error.response.data.message ||
            "Something went wrong during callLogInServiceProviderApi"
        );
    } finally {
        dispatch(setLoading(false));
    }
};

// 3. Sign Out API Call
export const callSignOutServiceProviderApi = async (dispatch) => {
    dispatch(setLoading(true));

    try {
        const response = await axios.get(`${API_URL}/signOut`, {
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
export const getServiceProviderUser = async () => {
    try {
        const response = await axios.get(`${API_URL}/user`, {
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        throw new Error(
            error?.response?.data?.message ||
            "Something went wrong during getServiceProviderUserApiCall"
        );
    }
};

// 5. get reviews
// src/services/reviewService.js

export async function fetchServiceProviderReviews() {
    try {
        const res = await axios.get(`${API_URL}/reviews`, {
            withCredentials: true,
        });

        return res.data.reviews;
    } catch (err) {
        console.error("Error fetching reviews:", err);
        throw err;
    }
}
// 6. day off

export async function callEnableDayOffApi() {
    try {
        const response = await axios.post(
            `${API_URL}/dayoff`,
            {}, // send empty body
            { withCredentials: true }
        );
        if (response.status === 200) {
            toast.success("Day off successfully enabled.");
        }
        if (response.status === 400) {
            toast.error(response?.message);
        }
        return response;
    } catch (error) {
        console.log(error);
        
        console.log(error?.response?.data?.message);

        toast.error(error?.data?.message || "something went wrong");
        console.error("Day off error:", error.response?.data || error.message);
    }
}
// 7. getAllNotifications

export const callGetNotificationsApi = async () => {
    try {
        const response = await axios.get(`${API_URL}/notifications`, {
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        console.log(
            error.response.data.message ||
                "Something went wrong during callGetNotificationsApi"
        );
    }
};
