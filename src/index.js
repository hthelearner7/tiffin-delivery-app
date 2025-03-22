import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import store from "./store";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
        {/* <UserProvider> */}
        <Provider store={store}>
            <App />
            <ToastContainer newestOnTop />
        </Provider>
        {/* </UserProvider> */}
    </React.StrictMode>
);
