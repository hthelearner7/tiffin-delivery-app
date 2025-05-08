import React, { useEffect, useState } from "react";
import MenuHolder from "./MenuHolder";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import ReviewSection from "../Reviews/Reviews";
import SubscriptionSection from "./SubscriptionSection";
import { callGetAllReviewsOfAServiceProvider } from "../../services/customerService";
import LoaderComponent from "../../utils/Loader";
const ServiceProviderInfo = () => {
    const serviceProviderId = useParams().providerId;
    // console.log("useparams", useParams());
    const [loading, setLoading] = useState(false);

    const serviceProviders = useSelector(
        (state) => state.serviceProvider.serviceProviders
    );
    const provider = serviceProviders.find(
        (sp) => sp._id === serviceProviderId
    );

    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        const fetchReviews = async () => {
            setLoading(true);
            try {
                const res = await callGetAllReviewsOfAServiceProvider({
                    providerId: serviceProviderId,
                });
                // console.log("all reviews => ", res.reviews);
                setReviews(res.reviews); // Store the reviews in the state
            } catch (error) {
                console.error("Failed to fetch reviews:", error);
            } finally {
                setLoading(false);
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

    // console.log(subscriptions);
    // console.log(provider);

    if (loading) {
        return <LoaderComponent />;
    }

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
