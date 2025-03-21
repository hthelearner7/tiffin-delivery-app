import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProviders } from "../../features/user/userSlice";

const ProvidersList = () => {
    const dispatch = useDispatch();
    const { providers, isLoading, error } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(fetchProviders());
    }, [dispatch]);

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h1>Service Providers</h1>
            <ul>
                {providers.map((provider) => (
                    <li key={provider._id}>
                        {provider.name} - {provider.email}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ProvidersList;
