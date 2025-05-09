import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

import {
    fetchServiceProviderUser,
    fetchUser,
    setUser,
} from "../../features/user/userSlice";
import Navbar from "../Navbar/Navbar";
import Navbar2 from "../Navbar/Navbar2";
import { getServiceProviderUser } from "../../services/serviceProviderService";

const RootLayout = () => {
    const location = useLocation();
    const dispatch = useDispatch();

    console.log("location", location);

    useEffect(() => {
        if (location.pathname.startsWith("/service-provider")) {
            const fetchServiceProvider= async ()=>{
                try {
                    const response= await getServiceProviderUser();
                    if(response.serviceProvider)dispatch(setUser(response.serviceProvider));
                } catch (error) {
                    console.log("User not logged in");
                }
            }
            fetchServiceProvider();
            //dispatch(fetchServiceProviderUser());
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
