import { Outlet } from "react-router-dom";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

const DelPartner = () => {
    const { user } = useSelector((store) => store.user);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (!user && location.pathname === "/delivery-partner/signUp") {
            // console.log("do nothing");
        } else if (!user && location.pathname !== "/delivery-partner/signin") {
            navigate("/delivery-partner/signin");
        } else if (user && location.pathname === "/delivery-partner") {
            navigate("/delivery-partner/dashboard");
        }
    }, [user, location.pathname]);
    return <Outlet />;
};

export default DelPartner;
