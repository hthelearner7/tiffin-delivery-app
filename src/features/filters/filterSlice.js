import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    ratingFilter: null,
    priceFilter: null,
    planTypeFilter: null,
    showRatingOptions: false,
    showPriceOptions: false,
    showPlanTypeOptions: false,
};

const filterSlice = createSlice({
    name: "filter",
    initialState,
    reducers: {
        setRatingFilter: (state, action) => {
            state.ratingFilter = action.payload;
        },
        setPriceFilter: (state, action) => {
            state.priceFilter = action.payload;
        },
        setPlanTypeFilter: (state, action) => {
            state.planTypeFilter = action.payload;
        },
        toggleRatingOptions: (state) => {
            state.showRatingOptions = !state.showRatingOptions;
        },
        togglePriceOptions: (state) => {
            state.showPriceOptions = !state.showPriceOptions;
        },
        togglePlanTypeOptions: (state) => {
            state.showPlanTypeOptions = !state.showPlanTypeOptions;
        },
        clearAllFilters: (state) => {
            Object.assign(state, initialState);
        },
    },
});

export const {
    setRatingFilter,
    setPriceFilter,
    setPlanTypeFilter,
    toggleRatingOptions,
    togglePriceOptions,
    togglePlanTypeOptions,
    clearAllFilters,
} = filterSlice.actions;

export default filterSlice.reducer;
