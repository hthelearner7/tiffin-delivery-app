import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Outlet, useNavigate } from "react-router-dom";

const PageOne = () => {
    const { user } = useSelector((store) => store.user);
    const navigate = useNavigate();

    useEffect(() => {
        console.log("user->", user);
        if (!user) {
            navigate("/service-provider/signin");
        } else {
            navigate("/service-provider/dashboard");
        }
    }, []);

    return (
        <div>
            <Outlet />
        </div>
    );
};

export default PageOne;
