import React from "react";
import styles from "./NotificationPanel.module.css";

const NotificationPanel = ({ isOpen, notifications, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div
                className={styles.panel}
                onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside
            >
                <div className={styles.header}>
                    <h2>Notifications</h2>
                    <button className={styles.closeButton} onClick={onClose}>
                        &times;
                    </button>
                </div>
                <div className={styles.notificationsList}>
                    {notifications.length > 0 ? (
                        notifications.map((notification, index) => (
                            <div key={index} className={styles.notification}>
                                <h4>{notification.type}</h4>
                                <p>{notification.notificationText}</p>
                            </div>
                        ))
                    ) : (
                        <p className={styles.noNotifications}>
                            No notifications available.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NotificationPanel;
