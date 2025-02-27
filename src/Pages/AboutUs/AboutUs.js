import React from "react";
import styles from "./AboutUs.module.css";
const AboutUs = () => {
    return (
        <div className={styles.aboutUsContainer}>
            {/* Hero Section */}
            <section className={styles.heroSection}>
                <div className={styles.heroOverlay}>
                    <h1>ABOUT US</h1>
                </div>
            </section>

            {/* Mission Section */}
            {/* <section className="mission-section">
                <h2>Our Mission</h2>
                <p>
                    At Trophos, we believe that everyone deserves access
                    to fresh, hygienic, and tasty meals. Our mission is to bring
                    the comfort of homemade food to your busy lifestyle.
                </p>
            </section> */}
            <section className={styles.ourMission}>
                <h2>Our Mission</h2>
                <p>
                    Moving to a new city for a job or studies can be both
                    exciting and overwhelming. Amidst the hustle of adjusting to
                    a new environment, finding affordable, healthy, and
                    home-like meals is a challenge many face. For students
                    living on tight budgets and professionals working long
                    hours, the lack of nutritious food options often leads to
                    unhealthy eating habits or overspending on restaurant meals.
                    At <strong>Trophos</strong>, we aim to bridge this gap by
                    providing wholesome, freshly prepared, and budget-friendly
                    meals delivered right to your doorstep. Our service is
                    designed to bring the comfort of home-cooked food to those
                    living away from their families, ensuring that they stay
                    healthy and happy while pursuing their dreams.
                </p>
            </section>

            {/* Features Section */}

            {/* Story Section */}
            <section className={styles.storySection}>
                <h2>Our Story</h2>
                <p>
                    Trophos was born out of a love for food and a desire to help
                    people access nutritious, homemade meals. What started as a
                    small initiative has now grown into a trusted service for
                    many happy customers.
                </p>
                <div className={styles.whyHomecookedFood}>
                    <h2>Why Homecooked Food ?</h2>
                    <p>
                        In today’s fast-paced world, people often turn to fast
                        food or processed meals due to their busy schedules.
                        However, homecooked food stands out as a healthier and
                        more sustainable choice. It not only provides better
                        control over ingredients and portion sizes but also
                        ensures a balanced intake of nutrients. For individuals
                        living away from their families, homecooked food offers
                        a sense of comfort and familiarity, which can greatly
                        boost mental well-being. Moreover, it’s far more
                        economical than eating out regularly, allowing you to
                        save money while still enjoying delicious, wholesome
                        meals. At <strong>Trophos</strong>, we strive to bring
                        the goodness of homecooked food to your table, promoting
                        a healthier lifestyle without compromising on
                        convenience.
                    </p>
                </div>
            </section>

            {/* Testimonials Section */}

            <section className={styles.testimonialsSection}>
                <h2>What Our Potential Customers Would Say in the Future</h2>
                <div className={styles.testimonialsGrid}>
                    <blockquote>
                        "The meals are absolutely amazing! It feels like eating
                        at home. Highly recommend Tiffin Service to everyone."
                        <cite>— Test User</cite>
                    </blockquote>
                    <blockquote>
                        "Affordable, tasty, and delivered on time. Perfect for
                        busy professionals like me."
                        <cite>— Test User</cite>
                    </blockquote>
                    <blockquote>
                        "The customization options are fantastic. I can choose
                        what I want every day!"
                        <cite>— Test User</cite>
                    </blockquote>
                </div>
            </section>

            {/* Footer Section */}
            <footer className={styles.aboutUsFooter}>
                <div className={styles.footerContent}>
                    <h3>Contact Us</h3>
                    <p>Email: support@trophos.com</p>
                    <p>Phone: +91 .........</p>
                    <div className={styles.socialIcons}>
                        <a
                            href="https://www.facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Facebook
                        </a>
                        <a
                            href="https://www.instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Instagram
                        </a>
                        <a
                            href="https://www.twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Twitter
                        </a>
                    </div>
                </div>
                <p>© 2024 Tiffin Service. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default AboutUs;
