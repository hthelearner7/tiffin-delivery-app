// src/components/TestApi.js
import React, { useState } from "react";
import { signUp, signIn, signOut, getUser } from "../services/authService";

const TestApi = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [pincode, setPincode] = useState("");
    const [address, setAddress] = useState("");

    const handleSignUp = async () => {
        try {
            const response = await signUp({
                name,
                address,
                pincode,
                phone,
                email,
                password,
            });
            setMessage("SignUp Successful: " + JSON.stringify(response));
        } catch (error) {
            setMessage(error);
        }
    };

    const handleSignIn = async () => {
        try {
            const response = await signIn({ email, password });
            console.log(response);
            alert("success::signin");

            setMessage("SignIn Successful: " + JSON.stringify(response));
        } catch (error) {
            setMessage(error);
        }
    };

    const handleSignOut = async () => {
        try {
            const response = await signOut();
        } catch (error) {
            setMessage(error);
        }
    };

    const handleGetUser = async () => {
        try {
            const response = await getUser();
        } catch (error) {
            setMessage(error);
        }
    };

    return (
        <div>
            <h1>Test API Integration</h1>

            <div>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Pincode"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                />
            </div>

            <button onClick={handleSignUp}>Sign Up</button>
            <button onClick={handleSignIn}>Sign In</button>
            <button onClick={handleSignOut}>Sign Out</button>
            <button onClick={handleGetUser}>Get User</button>

            {message && <div>{message.message}</div>}
        </div>
    );
};

export default TestApi;
