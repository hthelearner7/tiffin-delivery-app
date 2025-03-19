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
import { useUser } from "./Contexts/userContext";
import AboutUs from "./Pages/AboutUs/AboutUs";
import MenuHolder from "./Components/Menu/MenuHolder";
import TestApi from "./Pages/TestApp";

function App() {
    const { user } = useUser();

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
                { path: "testAuth", element: <TestApi /> },
                { path: "signup", element: <SignUp /> },
                { path: "about", element: <AboutUs /> },
                {
                    element: <ProtectedRoute />,
                    children: [
                        { path: "account", element: <Account /> },
                        { path: "explore", element: <ExploreTiffins /> },
                        { path: "explore/menu", element: <MenuHolder /> },
                    ],
                },
            ],
        },
    ]);
    return (
        <div className="App">
            <RouterProvider router={router} />
        </div>
    );
}

export default App;
