import { NavLink, Outlet } from "react-router-dom";
import { Button } from "semantic-ui-react";
import logo from "../../assets/images/trophos logo.png";
import styles from "./Navbar.module.css";
import { useDispatch, useSelector } from "react-redux";
import NotificationIcon from "../Notification/NotificationIcon";
import { callSignOutServiceProviderApi } from "../../services/serviceProviderService";

function Navbar2() {
    const { user } = useSelector((store) => store.user);
    const dispatch = useDispatch();

    const handleLogout = () => {
        if (user) {
            console.log(user);
        }
        callSignOutServiceProviderApi(dispatch);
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
                        to="/service-provider"
                    >
                        <h4>Home</h4>
                    </NavLink>

                    {user && (
                        <NavLink
                            className={({ isActive }) =>
                                isActive ? `${styles.itemActive}` : ""
                            }
                            to="/service-provider/account"
                        >
                            <h4>Account</h4>
                        </NavLink>
                    )}

                    {user && <NotificationIcon />}

                    <NavLink
                        to={
                            user
                                ? "/service-provider"
                                : "/service-provider/signin"
                        }
                    >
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
                            <NavLink to={!user && "/signin"}>
                                Sign in as User?
                            </NavLink>
                        </div>
                    </NavLink>
                </div>
                <Button onClick={handleLogout}>signout</Button>
            </nav>
            <Outlet />
        </>
    );
}
export default Navbar2;
