import { useEffect, useState } from "react";
import {
    Container,
    Form,
    Button,
    Grid,
    Header,
    Segment,
    Input,
    Divider,
} from "semantic-ui-react";
import styles from "./SignUp.module.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import LoaderComponent from "../../utils/Loader";
import { callRegisterServiceProviderApi } from "../../services/serviceProviderService";
function SignUp() {
    const [name, setName] = useState("");
    const [restaurantName, setRestaurantName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [pincode, setPincode] = useState("");
    const [address, setAddress] = useState("");
    const [error, setError] = useState("");
    const [planOneAmount, setPlanOneAmount] = useState();
    const [planTwoAmount, setPlanTwoAmount] = useState();
    const [planThreeAmount, setPlanThreeAmount] = useState();
    // menu
    const [menu, setMenu] = useState({
        lunch: [{ dishName: "", dishImageUrl: "" }],
        dinner: [{ dishName: "", dishImageUrl: "" }],
    });
    const handleMenuChange = (meal, index, field, value) => {
        const updatedItems = [...menu[meal]];
        updatedItems[index][field] = value;

        setMenu({
            ...menu,
            [meal]: updatedItems,
        });
    };
    const handleAddMenuItem = (meal) => {
        setMenu({
            ...menu,
            [meal]: [...menu[meal], { dishName: "", dishImageUrl: "" }],
        });
    };
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.user);
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        if (password !== confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        // Clear the error if passwords match
        setError("");
        try {
            const response = await callRegisterServiceProviderApi(
                {
                    name,
                    address,
                    pincode,
                    phone,
                    email,
                    password,
                    restaurantName,
                    amount: [planOneAmount, planTwoAmount, planThreeAmount],
                    menu,
                },
                dispatch
            );
            if (response) {
                console.log(response);

                setLoading(false);
                toast("Signed up successfully");
                navigate("/service-provider");
            }
        } catch (error) {
            setLoading(false);
            toast("Sign up failed");
        }
    };

    useEffect(() => {
        if (user) navigate("/service-provider");
    }, [user, navigate]);

    if (loading) {
        return <LoaderComponent />;
    }

    return (
        <Container style={{ maxWidth: "500px", marginTop: "5em" }}>
            <Segment raised style={{ padding: "5rem" }}>
                <Header as="h2" textAlign="center" color="blue">
                    Sign Up for Trophos as Service Provider
                </Header>
                {error && (
                    <p style={{ color: "red", textAlign: "center" }}>{error}</p>
                )}
                <Form onSubmit={handleSubmit} className={styles.formContainer}>
                    <Form.Input
                        label="Name"
                        placeholder="Enter the name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <Form.Input
                        label="Restaurant Name"
                        placeholder="Enter the Restaurant Name"
                        value={restaurantName}
                        onChange={(e) => setRestaurantName(e.target.value)}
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
                    <Form.Input
                        label="Amount of 1 month Plan"
                        placeholder="Enter your price"
                        type="text"
                        value={planOneAmount}
                        onChange={(e) => setPlanOneAmount(e.target.value)}
                        required
                    />
                    <Form.Input
                        label="Amount of 3 month Plan"
                        placeholder="Enter your price"
                        type="text"
                        value={planTwoAmount}
                        onChange={(e) => setPlanTwoAmount(e.target.value)}
                        required
                    />
                    <Form.Input
                        label="Amount of 6 month Plan"
                        placeholder="Enter your price"
                        type="text"
                        value={planThreeAmount}
                        onChange={(e) => setPlanThreeAmount(e.target.value)}
                        required
                    />
                    <Form.TextArea
                        label="Address"
                        placeholder="Enter your address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                    />
                    {["lunch", "dinner"].map((meal) => (
                        <Segment key={meal}>
                            <Header
                                as="h3"
                                textAlign="center"
                                content={meal.toUpperCase()}
                            />
                            {menu[meal].map((item, index) => (
                                <Form.Group widths="equal" key={index}>
                                    <Form.Field
                                        control={Input}
                                        label="Dish Name"
                                        placeholder="Enter dish name"
                                        value={item.dishName}
                                        onChange={(e) =>
                                            handleMenuChange(
                                                meal,
                                                index,
                                                "dishName",
                                                e.target.value
                                            )
                                        }
                                    />
                                    <Form.Field
                                        control={Input}
                                        label="Dish Image URL"
                                        placeholder="Enter image URL"
                                        value={item.dishImageUrl}
                                        onChange={(e) =>
                                            handleMenuChange(
                                                meal,
                                                index,
                                                "dishImageUrl",
                                                e.target.value
                                            )
                                        }
                                    />
                                </Form.Group>
                            ))}
                            <Button
                                type="button"
                                basic
                                color="green"
                                content={`+ Add ${meal} item`}
                                onClick={() => handleAddMenuItem(meal)}
                            />
                        </Segment>
                    ))}
                    <Divider />
                    <Button type="submit" color="blue">
                        Sign Up As Service Provider
                    </Button>
                </Form>
                <Grid centered style={{ marginTop: "1em" }}>
                    <Grid.Row style={{ alignItems: "center" }}>
                        <p style={{ margin: "0" }}>
                            Already have an account as a Service Provider?
                        </p>
                        <Link to="/service-provider/signin">
                            <Button
                                color="blue"
                                basic
                                style={{ marginLeft: "0.5em" }}
                            >
                                Sign In As Service Provider
                            </Button>
                        </Link>
                    </Grid.Row>
                </Grid>

                <div>
                    <NavLink to={"/signUp"} style={{ fontSize: "1.2rem" }}>
                        Sign Up As Customer
                    </NavLink>
                </div>
            </Segment>
        </Container>
    );
}
export default SignUp;
