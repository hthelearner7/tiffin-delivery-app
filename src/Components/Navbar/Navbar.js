import { NavLink, Outlet } from "react-router-dom";
import { Button } from "semantic-ui-react";
import logo from "../../assets/images/trophos logo.png";
import styles from "./Navbar.module.css";
import { useSelector } from "react-redux";
import { signOut } from "../../services/authService";
import NotificationIcon from "../Notification/NotificationIcon";
import { callGetNotificationsApi } from "../../services/customerService";

function Navbar() {
    const { user } = useSelector((store) => store.user);

    const handleLogout = () => {
        if (user) {
            signOut();
        }
    };

    return (
        <>
            <nav className={styles.navbar}>
                <div className={styles.logoContainer}>
                    <img className={styles.logo} src={logo} />
                </div>
                <div className={styles.navMenu}>
                    <NavLink
                        className={({ isActive }) =>
                            isActive ? `${styles.itemActive}` : ""
                        }
                        to="/"
                    >
                        <h4>Home</h4>
                    </NavLink>
                    {user && (
                        <NavLink
                            className={({ isActive }) =>
                                isActive ? `${styles.itemActive}` : ""
                            }
                            to="/explore"
                        >
                            <h4>Explore Tiffins</h4>
                        </NavLink>
                    )}
                    <NavLink
                        className={({ isActive }) =>
                            isActive ? `${styles.itemActive}` : ""
                        }
                        to="/about"
                    >
                        <h4>About us</h4>
                    </NavLink>
                    {user && (
                        <NavLink
                            className={({ isActive }) =>
                                isActive ? `${styles.itemActive}` : ""
                            }
                            to="/account"
                        >
                            <h4>Account</h4>
                        </NavLink>
                    )}

                    {user && (
                        <NotificationIcon
                            callApiFunction={callGetNotificationsApi}
                        />
                    )}

                    <NavLink to={user ? "/" : "/signin"}>
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                            }}
                        >
                            <Button
                                onClick={handleLogout}
                                color={user ? "orange" : "green"}
                            >
                                {user ? "Logout" : "Sign In"}
                            </Button>
                            <NavLink to={!user && "/service-provider/signin"}>
                                Sign in as Service Provider?
                            </NavLink>
                        </div>
                    </NavLink>
                </div>
            </nav>
            <Outlet />
        </>
    );
}
export default Navbar;
