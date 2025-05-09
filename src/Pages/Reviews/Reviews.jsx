import styles from "./Reviews.module.css";
import { useEffect, useState } from "react";
import { fetchServiceProviderReviews } from "../../services/serviceProviderService";

const Reviews = () => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadReviews = async () => {
            try {
                const data = await fetchServiceProviderReviews();
                setReviews(data);
            } catch (err) {
                console.error("Failed to load reviews");
            } finally {
                setLoading(false);
            }
        };
        loadReviews();
    }, []);

    return (
        <div className={styles.reviewsContainer}>
            <h2 className={styles.heading}>Customer Reviews</h2>

            {loading ? (
                <p className={styles.noReviews}>Loading...</p>
            ) : reviews.length === 0 ? (
                <p className={styles.noReviews}>No reviews yet.</p>
            ) : (
                <div className={styles.cardGrid}>
                    {reviews.map((review, idx) => (
                        <div key={idx} className={styles.card}>
                            <p className={styles.comment}>
                                “{review.reviewText}”
                            </p>
                            <div className={styles.rating}>
                                ⭐ {review.rating} / 5
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Reviews;
