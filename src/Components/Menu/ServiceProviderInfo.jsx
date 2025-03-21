import React from "react";
import MenuHolder from "./MenuHolder";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import ReviewSection from "../Reviews/Reviews";

const ServiceProviderMenu = ({}) => {
    const serviceProviderId = useParams().providerId;
    // console.log(useParams());

    const serviceProviders = useSelector(
        (state) => state.user.serviceProviders
    );
    const provider = serviceProviders.find(
        (sp) => sp._id === serviceProviderId
    );

    //* will be dynamic i future
    const reviews = [
        {
            userName: "Rahul Sharma",
            rating: 5,
            reviewText:
                "Amazing food! The packaging was neat and the taste was perfect. Highly recommended!",
            date: "2025-03-20",
        },
        {
            userName: "Priya Verma",
            rating: 4,
            reviewText:
                "Good food, but delivery was slightly delayed. Otherwise, great service!",
            date: "2025-03-18",
        },
        {
            userName: "Ankit Patel",
            rating: 5,
            reviewText:
                "Delicious meals with perfect spice levels. Affordable and healthy. Will order again!",
            date: "2025-03-17",
        },
        {
            userName: "Sneha Roy",
            rating: 3,
            reviewText:
                "Food was decent, but the portion size could be better. Overall, an okay experience.",
            date: "2025-03-16",
        },
        {
            userName: "Aman Gupta",
            rating: 4,
            reviewText:
                "Tasty food and hygienic packaging. Good value for money!",
            date: "2025-03-15",
        },
    ];

    return (
        <div style={{ backgroundColor: " #f8f9fa" }}>
            {provider ? (
                <>
                    <MenuHolder
                        menu={provider.menu}
                        address={provider.address}
                        restaurantName={provider.restaurantName}
                    />
                    <ReviewSection reviews={reviews} />
                </>
            ) : (
                <div>Provider not found</div>
            )}
        </div>
    );
};

export default ServiceProviderMenu;
