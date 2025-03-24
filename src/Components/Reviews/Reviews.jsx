import React from "react";
import styles from "./Reviews.module.css";
import AddReview from "./AddReview";

const ReviewSection = ({ reviews, providerId }) => {
    // console.log(reviews);

    return (
        <>
            <AddReview providerId={providerId} />

            {/* Displaying User Reviews */}
            <div className={styles.reviewSection}>
                <h2 className={styles.title}>User Reviews</h2>
                {reviews.length > 0 ? (
                    reviews.map((review, index) => {
                        const dateObject = new Date(review.createdAt);

                        const formattedDate =
                            dateObject.toLocaleDateString("en-GB");
                        return (
                            <div key={index} className={styles.reviewCard}>
                                <div className={styles.header}>
                                    <h3 className={styles.userName}>
                                        Anonymous
                                    </h3>
                                    <span className={styles.date}>
                                        {formattedDate}
                                    </span>
                                </div>
                                <div className={styles.rating}>
                                    {"⭐".repeat(review.rating)}
                                </div>
                                <p className={styles.reviewText}>
                                    {review.reviewText}
                                </p>
                            </div>
                        );
                    })
                ) : (
                    <p className={styles.noReviews}>
                        No reviews available yet.
                    </p>
                )}
            </div>
        </>
    );
};

export default ReviewSection;
