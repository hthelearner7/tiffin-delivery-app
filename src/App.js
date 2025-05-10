import "./App.css";
import "semantic-ui-css/semantic.min.css";

// new code
import { useState } from "react";
import { useSelector } from "react-redux";
import {
    createBrowserRouter,
    RouterProvider,
    Navigate,
    Outlet,
} from "react-router-dom";

import Home from "./Pages/Home/Home";

import SignIn from "./Pages/SignIn/SignIn";
import SignUp from "./Pages/SignUp/SignUp";
import AboutUs from "./Pages/AboutUs/AboutUs";
import Account from "./Pages/Account/Account";
import ExploreTiffins from "./Pages/ExploreTiffins/ExploreTiffins";

import { signIn } from "./services/authService";
import { callLogInServiceProviderApi } from "./services/serviceProviderService";
import RootLayout from "./Components/RootLayout/RootLayout";
import ServiceProviderInfo from "./Components/ServiceProviderDetails/ServiceProviderInfo";
import SignUpServiceProvider from "./Pages/SignUp/SignUpServiceProvider";

import TestApi from "./Pages/TestApp";
import LoaderComponent from "./utils/Loader";
import HomeServiceProvider from "./Pages/Home/HomeServiceProvider";
import PageOne from "./Pages/ServiceProvider/PageOne";
import Reviews from "./Pages/Reviews/Reviews";
import EditMenu from "./Pages/Edit-Menu/EditMenu";
import ServiceProviderDashboard from "./Components/Dashboards/ServiceProviderDashboard";
import DelSignUp from "./Pages/SignUp/DelSignUp";
import DelPartner from "./Pages/DeliveryPartner/DelPartner";
import { callDeliverySignInApi } from "./services/deliveryPartnerService";
import DeliveryPartnerDashboard from "./Components/Dashboards/DeliveryPartnerDashboard";

function App() {
    const { user, isLoading } = useSelector((store) => store.user);
    const [loading, setLoading] = useState(false);

    // Guarded route to protect access for logged-in users
    const ProtectedRoute = () => {
        if (!user) {
            return <Navigate to="/signin" replace />;
        }
        return <Outlet />;
    };
    const ProtectedRouteSp = () => {
        if (!user) {
            return <Navigate to="/service-provider/signin" replace />;
        }
        return <Outlet />;
    };

    const router = createBrowserRouter([
        {
            element: <RootLayout />,
            children: [
                { index: true, element: <Home /> },
                { path: "signin", element: <SignIn signIn={signIn} /> },
                {
                    path: "service-provider",
                    element: <PageOne />,
                    children: [
                        {
                            path: "dashboard",
                            element: <ServiceProviderDashboard />,
                        },
                        { path: "about", element: <AboutUs /> },
                        { path: "reviews", element: <Reviews /> },
                        { path: "edit-menu", element: <EditMenu /> },
                        {
                            path: "signin",

                            element: (
                                <SignIn
                                    role="Service Provider"
                                    signUpLink="/service-provider/signUp"
                                    signIn={callLogInServiceProviderApi}
                                />
                            ),
                        },
                        { path: "signUp", element: <SignUpServiceProvider /> },
                        { path: "account", element: <Account /> },
                    ],
                },
                {
                    path: "delivery-partner",
                    element: <DelPartner />,
                    children: [
                        {
                            path: "signin",
                            element: (
                                <SignIn
                                    role="delivery-partner"
                                    signUpLink="/delivery-partner/signUp"
                                    signIn={callDeliverySignInApi}
                                />
                            ),
                        },
                        { path: "signUp", element: <DelSignUp /> },
                        {
                            path: "dashboard",
                            element: <DeliveryPartnerDashboard />,
                        },
                    ],
                },

                { path: "signup", element: <SignUp /> },
                { path: "about", element: <AboutUs /> },
                { path: "testApis", element: <TestApi /> },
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

    return (
        <div className="App">
            {loading || isLoading ? (
                <LoaderComponent />
            ) : (
                <RouterProvider router={router} />
            )}
        </div>
    );
}

export default App;
