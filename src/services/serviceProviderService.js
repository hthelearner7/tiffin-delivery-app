import axios from "axios";

// 1. createServiceProvider API
const API_URL = "http://localhost:4000/api/service-provider";

export const callRegisterServiceProviderApi = async (serviceProviderData) => {
    try {
        const response = await axios.post(
            `${API_URL}/create`,
            serviceProviderData
        );
        return response.data;
    } catch (error) {
        throw (
            error.response.data.message ||
            "Something went wrong during callRegisterServiceProviderApi"
        );
    }
};
