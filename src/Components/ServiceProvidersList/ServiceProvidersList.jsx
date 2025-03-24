import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProviders } from "../../features/user/userSlice";
import LoaderComponent from "../../utils/Loader";

const ProvidersList = () => {
    const dispatch = useDispatch();
    const { providers } = useSelector((state) => state.user);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        try {
            dispatch(fetchProviders());
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }, [dispatch]);

    if (loading) return <LoaderComponent />;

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
