import React, { useEffect, useState } from "react";
import { Icon } from "semantic-ui-react";
import NotificationPanel from "./NotificationPanel";
import styles from "./NotificationIcon.module.css";
import { callGetNotificationsApi } from "../../services/customerService";

const NotificationIcon = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Dummy notifications
    const notifications = [
        {
            title: "Order Update",
            message: "Your order has been delivered successfully!",
        },
        {
            title: "Subscription Alert",
            message: "Your 1-month plan is about to expire.",
        },
        { title: "New Offer", message: "Flat 20% off on all subscriptions!" },
        {
            title: "Order Update",
            message: "Your order has been delivered successfully!",
        },
        {
            title: "Subscription Alert",
            message: "Your 1-month plan is about to expire.",
        },
        { title: "New Offer", message: "Flat 20% off on all subscriptions!" },
        {
            title: "Order Update",
            message: "Your order has been delivered successfully!",
        },
        {
            title: "Subscription Alert",
            message: "Your 1-month plan is about to expire.",
        },
        { title: "New Offer", message: "Flat 20% off on all subscriptions!" },
        {
            title: "Order Update",
            message: "Your order has been delivered successfully!",
        },
        {
            title: "Subscription Alert",
            message: "Your 1-month plan is about to expire.",
        },
        { title: "New Offer", message: "Flat 20% off on all subscriptions!" },
        {
            title: "Order Update",
            message: "Your order has been delivered successfully!",
        },
        {
            title: "Subscription Alert",
            message: "Your 1-month plan is about to expire.",
        },
        { title: "New Offer", message: "Flat 20% off on all subscriptions!" },
        {
            title: "Order Update",
            message: "Your order has been delivered successfully!",
        },
        {
            title: "Subscription Alert",
            message: "Your 1-month plan is about to expire.",
        },
        { title: "New Offer", message: "Flat 20% off on all subscriptions!" },
    ];

    const handleIconClick = () => setIsOpen(true);
    const handleClose = () => setIsOpen(false);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const res = await callGetNotificationsApi();
            } catch (error) {
                console.error("Failed to fetch notifications:", error);
            }
        };

        fetchNotifications();
    }, []);

    return (
        <>
            <Icon
                name="bell outline"
                size="large"
                className={styles.notificationIcon}
                onClick={handleIconClick}
            />
            <NotificationPanel
                isOpen={isOpen}
                onClose={handleClose}
                notifications={notifications}
            />
        </>
    );
};

export default NotificationIcon;
