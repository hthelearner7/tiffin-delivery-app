import styles from "./ServiceProviderDashboard.module.css";
import { useNavigate } from "react-router-dom";
import { Button } from "semantic-ui-react";
import axios from "axios";
import { toast } from "react-toastify";
import { callEnableDayOffApi } from "../../services/serviceProviderService"; // adjust path as needed

const ServiceProviderDashboard = () => {
    const navigate = useNavigate();

    const handleDayOff = async () => {
        await callEnableDayOffApi();
    };

    return (
        <div className={styles.dashboard}>
            <h2 className={styles.heading}>Welcome to Your Dashboard</h2>

            <div className={styles.actionsGrid}>
                <Button
                    className={styles.actionBtn}
                    color="red"
                    onClick={handleDayOff}
                >
                    Mark Today as Day Off
                </Button>

                <Button
                    className={styles.actionBtn}
                    color="blue"
                    onClick={() => navigate("/service-provider/reviews")}
                >
                    Check Reviews
                </Button>

                <Button
                    className={styles.actionBtn}
                    color="green"
                    onClick={() => navigate("/service-provider/account")}
                >
                    Go to Account
                </Button>

                <Button
                    className={styles.actionBtn}
                    color="teal"
                    onClick={() => navigate("/service-provider/notifications")}
                >
                    Check Notifications
                </Button>
            </div>
        </div>
    );
};

export default ServiceProviderDashboard;
