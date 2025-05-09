import React, { useEffect } from "react";
import { callDeliveryDashboardDataApi } from "../../services/deliveryPartnerService";
import { useDispatch, useSelector } from "react-redux";

const DeliveryPartnerDashboard = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        callDeliveryDashboardDataApi(dispatch);
    }, []);

    return <div>DeliveryPartnerDashboard</div>;
};

export default DeliveryPartnerDashboard;
