import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

import {
    fetchServiceProviderUser,
    fetchUser,
} from "../../features/user/userSlice";
import Navbar from "../Navbar/Navbar";
import Navbar2 from "../Navbar/Navbar2";

const RootLayout = () => {
    const location = useLocation();
    const dispatch = useDispatch();

    console.log("locarion", location);

    useEffect(() => {
        if (location.pathname.startsWith("/service-provider")) {
            console.log("sp req");
            alert("sp req");
            dispatch(fetchServiceProviderUser());
        } else {
            dispatch(fetchUser());
        }
    }, [location.pathname, dispatch]);

    return !location.pathname.startsWith("/service-provider") ? (
        <Navbar />
    ) : (
        <Navbar2 />
    );
};

export default RootLayout;
