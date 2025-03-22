import React, { useEffect, useState } from "react";
import MenuHolder from "./MenuHolder";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import ReviewSection from "../Reviews/Reviews";
import SubscriptionSection from "./SubscriptionSection";
import { callGetAllReviewsOfAServiceProvider } from "../../services/customerService";
const ServiceProviderInfo = () => {
    const serviceProviderId = useParams().providerId;
    // console.log(useParams());

    const serviceProviders = useSelector(
        (state) => state.user.serviceProviders
    );
    const provider = serviceProviders.find(
        (sp) => sp._id === serviceProviderId
    );

    //* will be dynamic in future
    // const reviews = [
    //     {
    //         rating: 5,
    //         reviewText:
    //             "Amazing food! The packaging was neat and the taste was perfect. Highly recommended!",
    //         date: "2025-03-20",
    //     },
    //     {
    //         rating: 4,
    //         reviewText:
    //             "Good food, but delivery was slightly delayed. Otherwise, great service!",
    //         date: "2025-03-18",
    //     },
    //     {
    //         rating: 5,
    //         reviewText:
    //             "Delicious meals with perfect spice levels. Affordable and healthy. Will order again!",
    //         date: "2025-03-17",
    //     },
    //     {
    //         rating: 3,
    //         reviewText:
    //             "Food was decent, but the portion size could be better. Overall, an okay experience.",
    //         date: "2025-03-16",
    //     },
    //     {
    //         rating: 4,
    //         reviewText:
    //             "Tasty food and hygienic packaging. Good value for money!",
    //         date: "2025-03-15",
    //     },
    // ];

    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const res = await callGetAllReviewsOfAServiceProvider({
                    providerId: serviceProviderId,
                });
                console.log("all reviews => ", res.reviews);
                setReviews(res.reviews); // Store the reviews in the state
            } catch (error) {
                console.error("Failed to fetch reviews:", error);
            }
        };

        fetchReviews();
    }, [serviceProviderId]);

    const subscriptions = [
        {
            name: "1 Month Plan",
            description:
                "Enjoy delicious meals for a month. Perfect for short-term needs.",
            price: provider?.amount?.[0],
            months: 1,
        },
        {
            name: "3 Months Plan",
            description:
                "Best value! Get meals for 3 months at a discounted rate.",
            price: provider?.amount?.[1],
            months: 3,
        },
        {
            name: "6 Months Plan",
            description:
                "Long-term plan for regular customers. Significant savings included.",
            price: provider?.amount?.[2],
            months: 6,
        },
    ];

    console.log(subscriptions);
    console.log(provider);

    return (
        <div style={{ backgroundColor: " #f8f9fa" }}>
            {provider ? (
                <>
                    <SubscriptionSection
                        providerName={provider?.name}
                        providerId={provider?._id}
                        subscriptions={subscriptions}
                    />
                    <MenuHolder
                        menu={provider.menu}
                        address={provider.address}
                        restaurantName={provider.restaurantName}
                    />
                    <ReviewSection
                        providerId={provider?._id}
                        reviews={reviews}
                    />
                </>
            ) : (
                <div>Provider not found</div>
            )}
        </div>
    );
};

export default ServiceProviderInfo;
