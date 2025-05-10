import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

import {
    fetchDeliveryPartnerUser,
    fetchServiceProviderUser,
    fetchUser,
    setUser,
} from "../../features/user/userSlice";
import Navbar from "../Navbar/Navbar";
import Navbar2 from "../Navbar/Navbar2";
import { getServiceProviderUser } from "../../services/serviceProviderService";
import NavbarDeliveryPartner from "../Navbar/NavbarDeliveryPartner";
import { callDeliveryGetUserApi } from "../../services/deliveryPartnerService";

const RootLayout = () => {
    const location = useLocation();
    const dispatch = useDispatch();

    console.log("location", location);

    useEffect(() => {
        if (location.pathname.startsWith("/service-provider")) {
            const fetchServiceProvider = async () => {
                try {
                    const response = await getServiceProviderUser();
                    if (response.serviceProvider)
                        dispatch(setUser(response.serviceProvider));
                } catch (error) {
                    console.log("User not logged in");
                }
            };
            fetchServiceProvider();
            // dispatch(fetchServiceProviderUser());
        } else if (location.pathname.startsWith("/delivery-partner")) {
            const fetchDeliveryPartner = async () => {
                try {
                    const response = await callDeliveryGetUserApi();
                    if (response?.data?.deliveryPartner)
                        dispatch(setUser(response?.data?.deliveryPartner));
                } catch (error) {
                    console.log("Delivery Partner not logged in");
                }
            };
            fetchDeliveryPartner();
            dispatch(fetchDeliveryPartnerUser());
        } else {
            dispatch(fetchUser());
        }
    }, [location.pathname, dispatch]);

    if (location.pathname.startsWith("/service-provider")) {
        return <Navbar2 />;
    } else if (location.pathname.startsWith("/delivery-partner")) {
        return <NavbarDeliveryPartner />;
    } else {
        return <Navbar />;
    }
};

export default RootLayout;
