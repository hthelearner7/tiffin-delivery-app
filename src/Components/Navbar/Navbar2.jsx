// import { Navigate, NavLink, Outlet, useNavigate } from "react-router-dom";
// import { Button } from "semantic-ui-react";
// import logo from "../../assets/images/trophos logo.png";
// import styles from "./Navbar.module.css";
// import { useDispatch, useSelector } from "react-redux";
// import { callSignOutServiceProviderApi } from "../../services/serviceProviderService";
// import { Link } from "react-router-dom";

// function Navbar2() {
//     const { user } = useSelector((store) => store.user);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     const handleLogout = () => {
//         if (user) {
//             console.log(user);
//         }
//         callSignOutServiceProviderApi(dispatch);
//     };

//     return (
//         <>
//             <nav className={styles.navbar}>
//                 <div className={styles.logoContainer}>
//                     <img className={styles.logo} src={logo} />
//                 </div>
//                 <div className={styles.navMenu}>
//                     <NavLink
//                         className={({ isActive }) =>
//                             isActive ? `${styles.itemActive}` : ""
//                         }
//                         to="/service-provider"
//                     >
//                         <h4>Home</h4>
//                     </NavLink>

//                     <NavLink
//                         to={
//                             user
//                                 ? "/service-provider"
//                                 : "/service-provider/signin"
//                         }
//                     >
//                         <div
//                             style={{
//                                 display: "flex",
//                                 flexDirection: "column",
//                                 justifyContent: "space-between",
//                             }}
//                         >
//                             <Button>
//                                 <Link to="/service-provider/signin">Login</Link>
//                             </Button>
//                             <br />
//                             <NavLink to={!user && "/signin"}>
//                                 Sign in as User?
//                             </NavLink>
//                         </div>
//                     </NavLink>
//                 </div>
//                 <Button onClick={handleLogout}>signout</Button>
//             </nav>
//             <Outlet />
//         </>
//     );
// }
// export default Navbar2;

// new code
import { useNavigate } from "react-router-dom";
import { Button } from "semantic-ui-react";
import logo from "../../assets/images/trophos logo.png";
import styles from "./Navbar.module.css";
import { useDispatch, useSelector } from "react-redux";
import { callSignOutServiceProviderApi } from "../../services/serviceProviderService";
import { Link, Outlet } from "react-router-dom";

function Navbar2() {
    const { user } = useSelector((store) => store.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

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
                    <img className={styles.logo} src={logo} alt="Logo" />
                </div>

                <div className={styles.navMenu}>
                    <Link
                        to="/service-provider"
                        className={styles.itemActive}
                        style={{ textDecoration: "none" }}
                    >
                        <h4>Home</h4>
                    </Link>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            gap: "0.5rem",
                        }}
                    >
                        <Button
                            onClick={() => navigate("/service-provider/signin")}
                            disabled={!!user}
                        >
                            Login
                        </Button>

                        <Button
                            basic
                            onClick={() => navigate("/signin")}
                            disabled={!!user}
                        >
                            Sign in as User?
                        </Button>
                    </div>
                </div>

                <Button onClick={handleLogout} disabled={!user}>
                    Sign Out
                </Button>
            </nav>
            <Outlet />
        </>
    );
}

export default Navbar2;
