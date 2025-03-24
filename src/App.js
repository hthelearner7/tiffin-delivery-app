import {
    createBrowserRouter,
    Outlet,
    RouterProvider,
    Navigate,
} from "react-router-dom";
import "./App.css";
import "semantic-ui-css/semantic.min.css";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import Account from "./Pages/Account/Account";
import ExploreTiffins from "./Pages/ExploreTiffins/ExploreTiffins";
import SignIn from "./Pages/SignIn/SignIn";
import SignUp from "./Pages/SignUp/SignUp";
import AboutUs from "./Pages/AboutUs/AboutUs";
import TestApi from "./Pages/TestApp";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "./features/user/userSlice";
import { useEffect, useState } from "react";
import LoaderComponent from "./utils/Loader";
import ServiceProviderInfo from "./Components/ServiceProviderDetails/ServiceProviderInfo";

function App() {
    const { user, isLoading } = useSelector((store) => {
        return store.user;
    });

    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();

    const ProtectedRoute = () => {
        if (!user) {
            return <Navigate to="/signin" replace />;
        }
        return <Outlet />;
    };

    const router = createBrowserRouter([
        {
            element: <Navbar />,
            children: [
                { index: true, element: <Home /> },
                { path: "signin", element: <SignIn /> },
                { path: "testApis", element: <TestApi /> },
                { path: "signup", element: <SignUp /> },
                { path: "about", element: <AboutUs /> },
                {
                    element: <ProtectedRoute />,
                    children: [
                        { path: "account", element: <Account /> },
                        { path: "explore", element: <ExploreTiffins /> },
                        {
                            path: "explore/menu/:providerId",
                            element: <ServiceProviderInfo />,
                        },
                    ],
                },
            ],
        },
    ]);

    useEffect(() => {
        setLoading(true);
        try {
            dispatch(fetchUser()); //* if user is already present then call this api
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }, []);

    if (loading || isLoading) {
        return <LoaderComponent />;
    }

    return (
        <div className="App">
            <RouterProvider router={router} />
        </div>
    );
}

export default App;
