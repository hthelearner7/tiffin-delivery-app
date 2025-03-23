import { NavLink, Outlet } from "react-router-dom";
import { Button } from "semantic-ui-react";
import logo from "../../assets/images/trophos logo.png";
import styles from "./Navbar.module.css";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "../../services/authService";
import NotificationIcon from "../Notification/NotificationIcon";

function Navbar() {
    // const { user } = useUser();
    const { user } = useSelector((store) => store.user);
    // const dispatch = useDispatch();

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

                    {user && <NotificationIcon />}

                    <NavLink to={user ? "/" : "/signin"}>
                        <Button
                            onClick={handleLogout}
                            color={user ? "orange" : "green"}
                        >
                            {user ? "Logout" : "Sign In"}
                        </Button>
                    </NavLink>
                </div>
            </nav>
            <Outlet />
        </>
    );
}
export default Navbar;
