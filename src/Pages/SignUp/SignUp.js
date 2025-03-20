import { useEffect, useState } from "react";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { auth, db } from '../../Firebase/Firebaseinit';
// import { doc, setDoc } from "firebase/firestore";
import {
    Container,
    Form,
    Button,
    Grid,
    Header,
    Segment,
} from "semantic-ui-react";
import styles from "./SignUp.module.css";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signUp } from "../../services/authService";
import LoaderComponent from "../../utils/Loader";
import { setLoading } from "../../features/user/userSlice";
function SignUp() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [pincode, setPincode] = useState("");
    const [address, setAddress] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.user);
    const dispatch = useDispatch();

    const handleSubmit = async (e) => {
        dispatch(setLoading(true));
        e.preventDefault();
        if (password !== confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        // Clear the error if passwords match
        setError("");

        try {
            const response = await signUp({
                name,
                email,
                phone,
                password,
                pincode,
                address,
            });
            if (response) {
                dispatch(setLoading(false));

                navigate("/");
            }
            console.log(response.message);
        } catch (error) {
            dispatch(setLoading(false));

            console.error(error);
        }
    };

    useEffect(() => {
        if (user) navigate("/");
    }, [user, navigate]);

    return (
        <Container style={{ maxWidth: "500px", marginTop: "5em" }}>
            <Segment raised style={{ padding: "5rem" }}>
                <Header as="h2" textAlign="center" color="blue">
                    Sign Up for Trophos
                </Header>
                {error && (
                    <p style={{ color: "red", textAlign: "center" }}>{error}</p>
                )}
                <Form onSubmit={handleSubmit} className={styles.formContainer}>
                    <Form.Input
                        label="Name"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <Form.Input
                        label="Email"
                        placeholder="Enter your email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Form.Input
                        label="Phone Number"
                        placeholder="Enter your phone number"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />
                    <Form.Input
                        label="Password"
                        placeholder="Enter your password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <Form.Input
                        label="Confirm Password"
                        placeholder="Confirm your password"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                    <Form.Input
                        label="Pincode"
                        placeholder="Enter your pincode"
                        type="text"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        required
                    />
                    <Form.TextArea
                        label="Address"
                        placeholder="Enter your address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                    />
                    <Button type="submit" color="blue">
                        Sign Up
                    </Button>
                </Form>
                <Grid centered style={{ marginTop: "1em" }}>
                    <Grid.Row style={{ alignItems: "center" }}>
                        <p style={{ margin: "0" }}>Already have an account?</p>
                        <Link to="/signin">
                            <Button
                                color="blue"
                                basic
                                style={{ marginLeft: "0.5em" }}
                            >
                                Sign In
                            </Button>
                        </Link>
                    </Grid.Row>
                </Grid>
            </Segment>
        </Container>
    );
}
export default SignUp;
