// deliverySlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    restaurantPickUpDetails: null,
    customerDropOffDetails: null,
};

const deliveryData = createSlice({
    name: "delivery",
    initialState,
    reducers: {
        setRestaurantPickUpDetails: (state, action) => {
            state.restaurantPickUpDetails = action.payload;
        },
        setCustomerDropOffDetails: (state, action) => {
            state.customerDropOffDetails = action.payload;
        },
        clearDeliveryDetails: (state) => {
            state.restaurantPickUpDetails = null;
            state.customerDropOffDetails = null;
        },
    },
});

export const {
    setRestaurantPickUpDetails,
    setCustomerDropOffDetails,
    clearDeliveryDetails,
} = deliveryData.actions;

export default deliveryData.reducer;
