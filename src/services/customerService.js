import axios from "axios";

const API_URL = "http://localhost:4000/api/customer";

export const callGetAllServiceProviderApi = async () => {
    try {
        const response = await axios.get(`${API_URL}/providers`, {
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        throw (
            error.response.data.message ||
            "Something went wrong during callGetAllServiceProviderApi"
        );
    }
};
