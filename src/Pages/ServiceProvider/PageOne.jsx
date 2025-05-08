import React, { useEffect } from "react";
import { useSelector } from "react-redux";

const PageOne = () => {
    const { user } = useSelector((store) => store.user);

    useEffect(() => {
        console.log("user", user);
    }, []);

    return <div>PageOne</div>;
};

export default PageOne;
