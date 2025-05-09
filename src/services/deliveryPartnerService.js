import axios from "axios";
import { logoutUser, setLoading, setUser } from "../features/user/userSlice";
import { toast } from "react-toastify";
import {
    setCustomerDropOffDetails,
    setRestaurantPickUpDetails,
} from "../features/delivery/deliverySlice";

const API_URL = "http://localhost:4000/api/delivery";
// 1. Sign Up API Call
export const callDeliverySignUpApi = async (userData, dispatch) => {
    dispatch(setLoading(true));
    try {
        const response = await axios.post(`${API_URL}/signup`, userData, {
            withCredentials: true,
        });
        dispatch(setUser(response.data.deliveryPartner)); // Store user info in Redux
        return response.data;
    } catch (error) {
        console.log(error);
    } finally {
        dispatch(setLoading(false));
    }
};

export const callDeliverySignInApi = async (userData, dispatch) => {
    dispatch(setLoading(true));
    try {
        const response = await axios.post(`${API_URL}/signin`, userData, {
            withCredentials: true,
        });
        console.log(response);

        dispatch(setUser(response.data.deliveryPartner)); // Store user info in Redux
        return response.data;
    } catch (error) {
        console.log(error);
    } finally {
        dispatch(setLoading(false));
    }
};

// 3. Sign Out API Call
export const callDeliverySignoutApi = async (dispatch) => {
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
export const callDeliveryGetUserApi = async () => {
    try {
        const response = await axios.get(`${API_URL}/user`, {
            withCredentials: true,
        });
        console.log(response);

        return response.data.deliveryPartner;
    } catch (error) {
        throw new Error(
            error?.response?.data?.message ||
                "Something went wrong during callDeliveryGetUserApi"
        );
    }
};

// 5. Get Delivery Details
export const callDeliveryDashboardDataApi = async (dispatch) => {
    try {
        const response = await axios.get(`${API_URL}/dashboard`, {
            withCredentials: true,
        });

        console.log(response);
        dispatch(
            setRestaurantPickUpDetails(response?.data?.restaurantPickUpDetails)
        );
        dispatch(
            setCustomerDropOffDetails(response?.data?.customerDropOffDetails)
        );

        return response.data;
    } catch (error) {
        toast.error("Something went wrong during callDeliveryDashboardDataApi");
    }
};
