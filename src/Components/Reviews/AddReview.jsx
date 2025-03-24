import React, { useState } from "react";
import styles from "./AddReview.module.css";
import { callAddReview } from "../../services/customerService";
import { toast } from "react-toastify";
import LoaderComponent from "../../utils/Loader";

const AddReview = ({ providerId }) => {
    const [newReview, setNewReview] = useState("");
    const [rating, setRating] = useState(0);
    const [loading, setLoading] = useState(false);

    const handleAddReview = async () => {
        if (newReview.trim() === "" || rating === 0) {
            toast.info("Please enter a review and select a rating.");
            return;
        }
        setLoading(true);
        try {
            callAddReview({ providerId, rating, reviewText: newReview });
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }

        // console.log("Review submitted:", { newReview, rating });

        // Clearing the input fields
        setNewReview("");
        setRating(0);
    };

    const handleRating = (index) => {
        setRating(index + 1);
    };

    if (loading) {
        return <LoaderComponent />;
    }

    return (
        <div className={styles.addReviewSection}>
            <h2 className={styles.heading}>Add Your Review</h2>
            <div className={styles.ratingContainer}>
                {[...Array(5)].map((_, index) => (
                    <span
                        key={index}
                        className={`${styles.star} ${
                            index < rating ? styles.filled : ""
                        }`}
                        onClick={() => handleRating(index)}
                    >
                        ★
                    </span>
                ))}
            </div>
            <textarea
                value={newReview}
                onChange={(e) => setNewReview(e.target.value)}
                placeholder="Write your review here..."
                className={styles.textarea}
            />
            <button onClick={handleAddReview} className={styles.submitButton}>
                Submit Review
            </button>
        </div>
    );
};

export default AddReview;
