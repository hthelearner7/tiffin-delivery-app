import { useNavigate, Link, Outlet } from "react-router-dom";
import { Button } from "semantic-ui-react";
import logo from "../../assets/images/trophos logo.png";
import styles from "./Navbar.module.css";

import { useDispatch, useSelector } from "react-redux";

import { callDeliverySignoutApi } from "../../services/deliveryPartnerService";

function NavbarDeliveryPartner() {
    const { user } = useSelector((store) => store.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        if (user) {
            console.log("Logging out:", user);
            callDeliverySignoutApi(dispatch);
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
                    {user && (
                        <>
                            <Link
                                to="/delivery-partner/dashboard"
                                className={styles.item}
                            >
                                Dashboard
                            </Link>
                        </>
                    )}
                </div>

                {/* Logout Button */}
                {user ? (
                    <Button onClick={handleLogout} color="red">
                        Logout
                    </Button>
                ) : (
                    <Button
                        onClick={() => navigate("/delivery-partner/signin")}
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

export default NavbarDeliveryPartner;
