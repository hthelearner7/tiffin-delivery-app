import React from "react";
import styles from "./Reviews.module.css";

const ReviewSection = ({ reviews }) => {
    return (
        <div className={styles.reviewSection}>
            <h2 className={styles.title}>User Reviews</h2>
            {reviews.length > 0 ? (
                reviews.map((review, index) => (
                    <div key={index} className={styles.reviewCard}>
                        <div className={styles.header}>
                            <h3 className={styles.userName}>
                                {review.userName}
                            </h3>
                            <span className={styles.date}>{review.date}</span>
                        </div>
                        <div className={styles.rating}>
                            {"⭐".repeat(review.rating)}
                        </div>
                        <p className={styles.reviewText}>{review.reviewText}</p>
                    </div>
                ))
            ) : (
                <p className={styles.noReviews}>No reviews available yet.</p>
            )}
        </div>
    );
};

export default ReviewSection;
