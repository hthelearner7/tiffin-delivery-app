import React, { useState } from "react";
import { Form, Button, Segment, Header, Message } from "semantic-ui-react";
import { callDeliverySignUpApi } from "../../services/deliveryPartnerService";

const DelSignUp = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        pincode: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e, { name, value }) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        setError("");

        try {
            // Replace this with your API call
            console.log("Submitted:", formData);

            await callDeliverySignUpApi(formData);

            // Reset form
            setFormData({
                name: "",
                email: "",
                password: "",
                phone: "",
                pincode: "",
            });
        } catch (err) {
            setError("Signup failed. Please try again.");
        }

        setLoading(false);
    };

    return (
        <Segment
            padded="very"
            style={{ maxWidth: 900, margin: "auto", marginTop: 50 }}
        >
            <Header as="h2" textAlign="center">
                Delivery Partner Signup
            </Header>
            <Form onSubmit={handleSubmit} loading={loading} error={!!error}>
                <Form.Input
                    label="Name"
                    placeholder="Enter your full name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <Form.Input
                    label="Email"
                    placeholder="Enter your email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <Form.Input
                    label="Password"
                    placeholder="Create a password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
                <Form.Input
                    label="Phone"
                    placeholder="Enter your phone number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />
                <Form.Input
                    label="Pincode"
                    placeholder="Enter your pincode"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    required
                />
                <Message error content={error} />
                <Button type="submit" primary fluid>
                    Sign Up
                </Button>
            </Form>
        </Segment>
    );
};

export default DelSignUp;
