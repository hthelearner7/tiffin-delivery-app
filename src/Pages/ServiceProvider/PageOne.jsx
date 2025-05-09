import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

const PageOne = () => {
    const { user } = useSelector((store) => store.user);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (!user && location.pathname === "/service-provider/signUp") {
            // console.log("do nothing");
        } else if (!user && location.pathname !== "/service-provider/signin") {
            navigate("/service-provider/signin");
        } else if (user && location.pathname === "/service-provider") {
            navigate("/service-provider/dashboard");
        }
    }, [user, location.pathname]);

    return (
        <div>
            <Outlet />
        </div>
    );
};

export default PageOne;
