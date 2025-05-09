import { useNavigate, Link, Outlet } from "react-router-dom";
import { Button } from "semantic-ui-react";
import logo from "../../assets/images/trophos logo.png";
import styles from "./Navbar.module.css";
import NotificationIcon from "../Notification/NotificationIcon";

import { useDispatch, useSelector } from "react-redux";
import {
    callGetNotificationsApi,
    callSignOutServiceProviderApi,
} from "../../services/serviceProviderService";

function Navbar2() {
    const { user } = useSelector((store) => store.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        if (user) {
            console.log("Logging out:", user);
            callSignOutServiceProviderApi(dispatch);
        }
    };

    return (
        <>
            <nav className={styles.navbar}>
                {/* Logo */}
                <div className={styles.logoContainer}>
                    <img className={styles.logo} src={logo} alt="Logo" />
                </div>

                {/* Navigation Links */}

                <div className={styles.navMenu}>
                    <Link to="/service-provider/about" className={styles.item}>
                        About Us
                    </Link>
                    {user && (
                        <>
                            <Link
                                to="/service-provider/dashboard"
                                className={styles.item}
                            >
                                Dashboard
                            </Link>
                            <Link
                                to="/service-provider/reviews"
                                className={styles.item}
                            >
                                Check Reviews
                            </Link>

                            <Link
                                to="/service-provider/account"
                                className={styles.item}
                            >
                                Account
                            </Link>

                            <Link
                                to="/service-provider/edit-menu"
                                className={styles.item}
                            >
                                Edit Menu
                            </Link>
                        </>
                    )}
                </div>

                {user && (
                    <NotificationIcon
                        callApiFunction={callGetNotificationsApi}
                    />
                )}

                {/* Logout Button */}
                {user ? (
                    <Button onClick={handleLogout} color="red">
                        Logout
                    </Button>
                ) : (
                    <Button
                        onClick={() => navigate("/service-provider/signin")}
                        color="green"
                    >
                        SignIn
                    </Button>
                )}
            </nav>

            {/* Nested Route Content */}
            <Outlet />
        </>
    );
}

export default Navbar2;
