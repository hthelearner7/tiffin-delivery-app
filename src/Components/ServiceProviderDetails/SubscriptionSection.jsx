import styles from "./SubscriptionSection.module.css";
import { useDispatch, useSelector } from "react-redux";
import {
    setLoading,
    subscribeToServiceProvider,
} from "../../features/user/userSlice";
import { toast } from "react-toastify";
import { callSubscribeToProviderApi } from "../../services/customerService";
import LoaderComponent from "../../utils/Loader";

const SubscriptionSection = ({ providerId, providerName, subscriptions }) => {
    const dispatch = useDispatch();

    const { currentSubscriptions } = useSelector((state) => state.user);
    const { isLoading } = useSelector((state) => state.user);

    // Check if the user has already subscribed to this provider
    const hasSubscribed = currentSubscriptions.some(
        (subscription) => subscription.providerId === providerId
    );

    const handleSubscribe = async (providerId, months) => {
        dispatch(setLoading(true));
        const startDate = new Date().toISOString(); // Capture the current date and time

        dispatch(subscribeToServiceProvider({ providerId, months, startDate }));
        await callSubscribeToProviderApi({ providerId, months });
        // console.log("res => ", res?.message);

        dispatch(setLoading(false));
    };

    if (isLoading) {
        console.log("loading::app:true");

        return <LoaderComponent />;
    }

    return (
        <div className={styles.subscriptionSection}>
            <h2
                style={{
                    fontSize: "2.5rem",
                    fontWeight: "700",
                    color: "black",
                    textAlign: "center",
                    margin: "20px 0",
                    borderBottom: "2px solid #FF8C00",
                    paddingBottom: "5px",
                    letterSpacing: "0.5px",
                }}
            >
                Subscribe to{" "}
                <span style={{ color: "#FF8C00" }}>
                    {providerName.toUpperCase()}
                </span>
            </h2>

            <div className={styles.subscriptionsContainer}>
                {subscriptions.map((subscription, index) => (
                    <div key={index} className={styles.subscriptionCard}>
                        <h3>{subscription.name}</h3>
                        <p>{subscription.description}</p>
                        <p>
                            <strong>Price: </strong>₹{subscription.price} /
                            month
                        </p>
                        <button
                            onClick={() =>
                                handleSubscribe(
                                    providerId,
                                    subscription?.months
                                )
                            }
                            style={{
                                padding: "10px 20px",
                                backgroundColor: hasSubscribed
                                    ? "#f5a623"
                                    : "#4caf50",
                                color: "white",
                                border: "none",
                                borderRadius: "5px",
                                cursor: "pointer",
                                fontSize: "16px",
                            }}
                            className={styles.subscribeButton}
                        >
                            {hasSubscribed ? "Subscribe Again" : "Subscribe"}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SubscriptionSection;
