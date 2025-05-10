import { useState, useEffect } from "react";

import { Link, NavLink, useNavigate } from "react-router-dom";
import {
    Container,
    Form,
    Button,
    Grid,
    Header,
    Segment,
} from "semantic-ui-react";

import { useDispatch, useSelector } from "react-redux";
import LoaderComponent from "../../utils/Loader";
function SignIn({ role = "User", signUpLink = "/signup", signIn }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { user } = useSelector((store) => store.user);
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();

    const handleSignin = async (e) => {
        setLoading(true);
        e.preventDefault();
        // console.log("Sign In:", { email, password });

        try {
            const response = await signIn({ email, password }, dispatch);
            if (response) {
                if (role === "User") {
                    navigate("/");
                } else if (role === "delivery-partner") {
                    navigate("/delivery-partner");
                } else {
                    navigate("/service-provider");
                }
                setLoading(false);
            }
            // console.log("signin res", response);
        } catch (error) {
            setLoading(false);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            if (role === "User") {
                navigate("/");
            } else if (role === "delivery-partner") {
                navigate("/delivery-partner");
            } else {
                navigate("/service-provider");
            }
            setLoading(false);
        }
    }, [user, navigate]);

    if (loading) {
        return <LoaderComponent />;
    }

    return (
        <Container style={{ maxWidth: "500px", marginTop: "5em" }}>
            <Segment raised style={{ padding: "5rem" }}>
                <Header as="h2" textAlign="center" color="blue">
                    Sign In to Trophos as {role}
                </Header>
                <Form onSubmit={handleSignin}>
                    <Form.Input
                        label="Email"
                        placeholder="Enter your email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{
                            maxWidth: "50vw",
                            marginLeft: "auto",
                            marginRight: "auto",
                        }}
                    />
                    <Form.Input
                        label="Password"
                        placeholder="Enter your password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{
                            maxWidth: "50vw",
                            marginLeft: "auto",
                            marginRight: "auto",
                        }}
                    />
                    <Button type="submit" color="blue">
                        Sign In
                    </Button>
                </Form>
                <Grid centered style={{ marginTop: "1em" }}>
                    <Grid.Row style={{ alignItems: "center" }}>
                        <p style={{ margin: "0" }}>Don't have an account?</p>
                        <Link to={signUpLink}>
                            <Button
                                color="blue"
                                basic
                                style={{ marginLeft: "0.5em" }}
                            >
                                Sign Up
                            </Button>
                        </Link>
                    </Grid.Row>
                </Grid>
                <div>
                    {role === "User" ? (
                        <>
                            <NavLink
                                to={"/service-provider/signin"}
                                style={{ fontSize: "1.2rem" }}
                            >
                                Sign In As Service Provider
                            </NavLink>
                            <br />
                            <NavLink
                                to={"/delivery-partner/signin"}
                                style={{ fontSize: "1.2rem" }}
                            >
                                Sign In As Delivery Partner
                            </NavLink>
                        </>
                    ) : (
                        <NavLink to={"/signin"} style={{ fontSize: "1.2rem" }}>
                            Sign In As User
                        </NavLink>
                    )}
                </div>
            </Segment>
        </Container>
    );
}
export default SignIn;
