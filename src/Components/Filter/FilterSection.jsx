import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Icon } from "semantic-ui-react";

import styles from "./FilterSection.module.css";
import {
    setRatingFilter,
    setPriceFilter,
    setPlanTypeFilter,
    toggleRatingOptions,
    togglePriceOptions,
    togglePlanTypeOptions,
    clearAllFilters,
} from "../../features/filters/filterSlice";
import LoaderComponent from "../../utils/Loader";
import SearchAutoComplete from "../Search/SearchAutoComplete";

const FilterSection = ({
    serviceProviders,
    filteredProviders,
    setFilteredProviders,
}) => {
    const dispatch = useDispatch();
    const {
        ratingFilter,
        priceFilter,
        planTypeFilter,
        showRatingOptions,
        showPriceOptions,
        showPlanTypeOptions,
    } = useSelector((state) => state.filter);

    const [isLoading, setIsLoading] = useState(false);

    const handleFilter = () => {
        setIsLoading(true);
        let updatedProviders = serviceProviders;

        if (ratingFilter) {
            updatedProviders = updatedProviders.filter(
                (provider) => provider.avgRating >= ratingFilter
            );
        }

        if (priceFilter && planTypeFilter !== null) {
            updatedProviders = updatedProviders.filter(
                (provider) =>
                    Array.isArray(provider.amount) &&
                    provider.amount[planTypeFilter] <= priceFilter
            );
        }

        if (planTypeFilter !== null) {
            updatedProviders = updatedProviders.filter(
                (provider) =>
                    Array.isArray(provider.amount) &&
                    provider.amount[planTypeFilter] !== undefined
            );
        }

        setFilteredProviders(updatedProviders);
        setIsLoading(false);
    };

    useEffect(() => {
        handleFilter();
    }, [ratingFilter, priceFilter, planTypeFilter]);

    if (isLoading) {
        return <LoaderComponent />;
    }

    return (
        <>
            <SearchAutoComplete
                serviceProviders={serviceProviders}
                setFilteredProviders={setFilteredProviders}
                filteredProviders={filteredProviders}
                handleFilter={handleFilter}
            />

            <div className={styles.filterSection}>
                <p
                    style={{
                        fontSize: "1.5rem",
                        fontWeight: "bolder",
                        textAlign: "center",
                        marginTop: "16px",
                    }}
                >
                    <Icon name="filter" /> Filters:{" "}
                </p>
                <div style={{ position: "relative" }}>
                    <Button
                        color={ratingFilter ? "red" : "blue"}
                        onClick={() => dispatch(toggleRatingOptions())}
                    >
                        <Icon className="star" />
                        Rating Filter {ratingFilter ? ` >=${ratingFilter}` : ""}
                    </Button>
                    {showRatingOptions && (
                        <div className={styles.dropdown}>
                            {[1, 2, 2.5, 3, 3.5, 4, 4.5, 5].map((rating) => (
                                <div
                                    key={rating}
                                    onClick={() => {
                                        dispatch(setRatingFilter(rating));
                                        dispatch(toggleRatingOptions());
                                        handleFilter();
                                    }}
                                >
                                    {`>= ${rating}`}
                                </div>
                            ))}
                            <div
                                onClick={() => {
                                    dispatch(setRatingFilter(null));
                                    dispatch(toggleRatingOptions());

                                    handleFilter();
                                }}
                            >
                                Remove Filter
                            </div>
                        </div>
                    )}
                </div>

                <div style={{ position: "relative" }}>
                    <Button
                        color={planTypeFilter !== null ? "red" : "blue"}
                        onClick={() => dispatch(togglePlanTypeOptions())}
                    >
                        Plan Type Filter{" "}
                        {planTypeFilter !== null
                            ? `(Plan ${planTypeFilter + 1})`
                            : ""}
                    </Button>
                    {showPlanTypeOptions && (
                        <div className={styles.dropdown}>
                            {[0, 1, 2].map((idx) => (
                                <div
                                    key={idx}
                                    onClick={() => {
                                        dispatch(setPlanTypeFilter(idx));
                                        dispatch(togglePlanTypeOptions());
                                        handleFilter();
                                    }}
                                >
                                    {idx === 0
                                        ? "1 month"
                                        : idx === 1
                                        ? "3 months"
                                        : "6 months"}
                                </div>
                            ))}
                            <div
                                onClick={() => {
                                    dispatch(setPlanTypeFilter(null));
                                    handleFilter();
                                    dispatch(togglePlanTypeOptions());
                                }}
                            >
                                Remove Filter
                            </div>
                        </div>
                    )}
                </div>

                <div style={{ position: "relative" }}>
                    <Button
                        color={priceFilter ? "red" : "blue"}
                        onClick={() => dispatch(togglePriceOptions())}
                    >
                        Price Filter {priceFilter ? `(<= ${priceFilter})` : ""}
                    </Button>
                    {showPriceOptions && (
                        <div className={styles.dropdown}>
                            {[
                                500, 1000, 1500, 2000, 2500, 5000, 7500, 10000,
                            ].map((price) => (
                                <div
                                    key={price}
                                    onClick={() => {
                                        dispatch(setPriceFilter(price));
                                        dispatch(togglePriceOptions());
                                        handleFilter();
                                    }}
                                >
                                    {`<= ₹ ${price}`}
                                </div>
                            ))}
                            <div
                                onClick={() => {
                                    dispatch(setPriceFilter(null));
                                    dispatch(togglePriceOptions());
                                    handleFilter();
                                }}
                            >
                                Remove Filter
                            </div>
                        </div>
                    )}
                </div>

                <Button
                    color="grey"
                    onClick={() => {
                        dispatch(clearAllFilters());
                        handleFilter();
                    }}
                >
                    Clear All Filters
                </Button>
            </div>
        </>
    );
};

export default FilterSection;
