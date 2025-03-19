// src/services/authService.js
import axios from "axios";

const API_URL = "http://localhost:4000/api/auth";

// 1. Sign Up API Call
export const signUp = async (userData) => {
    try {
        const response = await axios.post(`${API_URL}/signup`, userData, {
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        throw (
            error.response.data.message || "Something went wrong during signup"
        );
    }
};

// 2. Sign In API Call
export const signIn = async (userData) => {
    try {
        const response = await axios.post(`${API_URL}/signin`, userData, {
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        throw (
            error.response.data.message || "Something went wrong during signin"
        );
    }
};

// 3. Sign Out API Call
export const signOut = async () => {
    try {
        const response = await axios.get(`${API_URL}/signout`, {
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        throw (
            error.response.data.message || "Something went wrong during signout"
        );
    }
};

// 4. getUser API
export const getUser = async (userId) => {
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
