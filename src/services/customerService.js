import axios from "axios";
import { toast } from "react-toastify";

const API_URL = "http://localhost:4000/api/customer";

export const callGetAllServiceProviderApi = async () => {
    try {
        const response = await axios.get(`${API_URL}/providers`, {
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        console.log(
            error.response.data.message ||
                "Something went wrong during callGetAllServiceProviderApi"
        );
    }
};
export const callGetAllReviewsOfAServiceProvider = async ({ providerId }) => {
    try {
        const response = await axios.get(`${API_URL}/reviews/${providerId}`, {
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        console.log(
            error.response.data.message ||
                "Something went wrong during callGetAllReviewsOfAServiceProvider"
        );
    }
};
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

export const callSubscribeToProviderApi = async ({ providerId, months }) => {
    try {
        const response = await axios.post(
            `${API_URL}/subscribe`,
            { providerId, months },
            {
                withCredentials: true,
            }
        );

        if (response?.status === 200) {
            toast.success(
                `You have successfully subscribed to the ${months} months plan!`
            );
        }

        return response.data;
    } catch (error) {
        // console.log(error.message);
        toast.error("Not able to subscribe");
    }
};

export const callAddReview = async ({ providerId, rating, reviewText }) => {
    try {
        const response = await axios.post(
            `${API_URL}/add-review`,
            { providerId, rating, reviewText },
            {
                withCredentials: true,
            }
        );

        if (response?.status === 200) {
            // console.log("success");

            toast.success("Review submitted successfully");
        }

        // console.log("hello -> ", response);

        return response.data;
    } catch (error) {
        // console.log(error);

        toast.error(error?.response?.data?.message);
    }
};
