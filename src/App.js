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
import MenuHolder3 from "./Components/Menu/MenuHolder3";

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
                { path: "signup", element: <SignUp /> },
                { path: "about", element: <AboutUs /> },
                {
                    element: <ProtectedRoute />,
                    children: [
                        { path: "account", element: <Account /> },
                        { path: "explore", element: <ExploreTiffins /> },
                        { path: "explore/menu", element: <MenuHolder3 /> },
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
