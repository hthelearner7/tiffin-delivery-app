import { useState } from "react";
import {
    Container,
    Grid,
    Card,
    Image,
    Button,
    Icon,
    Header,
    Rating,
} from "semantic-ui-react";
import { serviceProviders } from "../../assets/data/componentData";
import styles from "./ExploreTiffins.module.css";
import { useNavigate } from "react-router-dom";
function ExploreTiffins() {
    const [filteredProviders, setFilteredProviders] =
        useState(serviceProviders);
    const navigate = useNavigate();

    const handleFilter = () => {
        // Example filter: Only show providers with a rating >= 4.5
        const filtered = serviceProviders.filter(
            (provider) => provider.rating >= 4.5
        );
        setFilteredProviders(filtered);
    };
    const handleMenuRouting = () => {
        navigate("/explore/menu");
    };
    return (
        <Container style={{ marginTop: "2em" }}>
            <Header as="h1" textAlign="center" style={{ color: "#1e5287" }}>
                Explore Tiffins
            </Header>
            <Button
                color="blue"
                onClick={handleFilter}
                style={{ margin: "2rem" }}
            >
                <Icon name="filter" />
                Filter
            </Button>
            <Grid>
                {serviceProviders.map((provider) => (
                    <Grid.Row key={provider.id}>
                        <Grid.Column>
                            <Card fluid className={styles.providerCard}>
                                <Image
                                    src={provider.image}
                                    alt={provider.name}
                                    wrapped
                                    ui={false}
                                />
                                <Card.Content>
                                    <Card.Header>{provider.name}</Card.Header>
                                    <Card.Meta>
                                        <span>
                                            Avg Price: {provider.avgPrice}
                                        </span>
                                    </Card.Meta>
                                    <Card.Description>
                                        {provider.description}
                                    </Card.Description>
                                </Card.Content>
                                <Card.Content extra>
                                    <Rating
                                        icon="star"
                                        defaultRating={Math.round(
                                            provider.rating
                                        )}
                                        maxRating={5}
                                        disabled
                                    />
                                    <span style={{ marginLeft: "0.5em" }}>
                                        {provider.rating.toFixed(1)}
                                    </span>
                                    <Button
                                        color="orange"
                                        floated="right"
                                        onClick={ handleMenuRouting }
                                    >
                                        View Details
                                    </Button>
                                </Card.Content>
                            </Card>
                        </Grid.Column>
                    </Grid.Row>
                ))}
            </Grid>
        </Container>
    );
}
export default ExploreTiffins;
