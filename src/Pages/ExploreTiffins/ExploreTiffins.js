import { useEffect, useState } from "react";
import {
    Container,
    Grid,
    Card,
    Image,
    Button,
    Header,
    Rating,
} from "semantic-ui-react";
// import { serviceProviders } from "../../assets/data/componentData";
import styles from "./ExploreTiffins.module.css";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProviders } from "../../features/user/userSlice";
import FilterSection from "../../Components/Filter/FilterSection";

function ExploreTiffins() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { serviceProviders, serviceProvidersLoaded, isLoading, error } =
        useSelector((state) => state.user);
    const [filteredProviders, setFilteredProviders] =
        useState(serviceProviders);

    useEffect(() => {
        if (!serviceProvidersLoaded) {
            dispatch(fetchProviders());
        }
    }, [dispatch, serviceProvidersLoaded]);

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    // console.log("providers => ", serviceProviders);

    return (
        <Container style={{ marginTop: "2em" }}>
            <Header as="h1" textAlign="center" style={{ color: "#1e5287" }}>
                Explore Tiffins
            </Header>
            {!serviceProvidersLoaded ? (
                <div>Loading...</div>
            ) : serviceProviders.length === 0 ? (
                <div>
                    No service providers available in your area.Try Refreshing
                    the page.
                </div>
            ) : (
                <>
                    {/* <FilterSection
                        serviceProviders={serviceProviders}
                        filteredProviders={filteredProviders}
                        setFilteredProviders={setFilteredProviders}
                    /> */}
                    <FilterSection
                        serviceProviders={serviceProviders}
                        setFilteredProviders={setFilteredProviders}
                    />

                    <Grid>
                        {filteredProviders.length > 0 ? (
                            filteredProviders?.map((provider) => (
                                <Grid.Row key={provider?._id}>
                                    <Grid.Column>
                                        <Card
                                            fluid
                                            className={styles.providerCard}
                                        >
                                            <Image
                                                src={
                                                    provider.restaurantCoverUrl
                                                }
                                                alt={provider.name}
                                                wrapped
                                                ui={false}
                                            />
                                            <Card.Content>
                                                <Card.Header>
                                                    {provider?.name}
                                                </Card.Header>
                                                <Card.Meta>
                                                    <span>
                                                        Avg Price:{" "}
                                                        {provider?.avgPrice}
                                                    </span>
                                                </Card.Meta>
                                                <Card.Description>
                                                    {provider.restaurantName ||
                                                        "nullVal"}
                                                </Card.Description>
                                            </Card.Content>
                                            <Card.Content extra>
                                                <Rating
                                                    icon="star"
                                                    defaultRating={Math.round(
                                                        provider.avgRating
                                                    )}
                                                    maxRating={5}
                                                    disabled
                                                />
                                                <span
                                                    style={{
                                                        marginLeft: "0.5em",
                                                    }}
                                                >
                                                    {provider?.avgRating.toFixed(
                                                        1
                                                    )}
                                                </span>
                                                <Button
                                                    color="orange"
                                                    floated="right"
                                                    onClick={() => {
                                                        navigate(
                                                            `/explore/menu/${provider._id}`
                                                        );
                                                    }}
                                                >
                                                    View Details
                                                </Button>
                                            </Card.Content>
                                        </Card>
                                    </Grid.Column>
                                </Grid.Row>
                            ))
                        ) : (
                            <p
                                style={{
                                    textAlign: "center",
                                    marginTop: "2rem",
                                    fontSize: "4rem",
                                    color: "black",
                                    fontWeight: "bold",
                                    width: "100%",
                                }}
                            >
                                No Results
                            </p>
                        )}
                    </Grid>
                </>
            )}
        </Container>
    );
}
export default ExploreTiffins;
