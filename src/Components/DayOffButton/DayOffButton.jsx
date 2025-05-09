import { useDispatch, useSelector } from "react-redux";
import styles from "./DayOffButton.module.css"; // Your module CSS
import { useState, useEffect } from "react";
import { callEnableDayOffApi } from "../../services/serviceProviderService";
import { updateDayOffEnabledOn } from "../../features/user/userSlice";

function DayOffButton() {
    const [isButtonDisabled, setIsButtonDisabled] = useState(false);
    const dispatch = useDispatch();

    let { user } = useSelector((state) => state.user); // Make sure dayOffEnabledOn is part of user
    console.log(user);

    let dayOffEnabledOn = user?.dayOffEnabledOn;

    useEffect(() => {
        console.log("user", user);

        dayOffEnabledOn = user?.dayOffEnabledOn;
        if (dayOffEnabledOn) {
            const now = new Date();
            const lastDayOff = new Date(dayOffEnabledOn);
            const hoursSince = (now - lastDayOff) / (1000 * 60 * 60); // convert ms to hours
            if (hoursSince < 24) {
                setIsButtonDisabled(true);
            }
        }
    }, [dayOffEnabledOn, isButtonDisabled]);

    const handleDayOff = async () => {
        const res = await callEnableDayOffApi();
        if (res?.status === 200) {
            const now = new Date().toISOString();
            dispatch(updateDayOffEnabledOn(now)); // update Redux state
            setIsButtonDisabled(true);
        }
        console.log(res);
    };

    return (
        <button
            className={styles.dayOffButton}
            onClick={handleDayOff}
            disabled={isButtonDisabled}
        >
            {isButtonDisabled ? "Day Off Enabled." : "Enable Day Off"}
        </button>
    );
}

export default DayOffButton;
