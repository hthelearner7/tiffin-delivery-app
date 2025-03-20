import {
    Button,
    Icon,
    /*Card,*/ Grid,
    Header,
    Divider,
} from "semantic-ui-react";
import styles from "./Account.module.css";

import Footer from "../../Components/Footer/Footer";
import { useSelector } from "react-redux";
function Account() {
    const { user } = useSelector((state) => state.user);

    return (
        <>
            <div className={styles.accountsPageContainer}>
                {/* Profile Section */}
                <div className={styles.profileHeader}>
                    <div className={styles.profilePicture}>
                        <span>{user?.name}</span>
                    </div>
                    <Header as="h2" style={{ color: "#FF5722" }}>
                        {" "}
                        {/* Orange for highlight */}
                        {user?.name}
                    </Header>
                    <p className={styles.userDetails}>{user?.email}</p>
                    <p className={styles.userDetails}>{user?.phone}</p>
                    <p className={styles.userDetails}>
                        {user?.address}, {user?.pincode}
                    </p>
                </div>

                <Divider />

                {/* Options Section */}
                <Grid
                    stackable
                    columns={2}
                    textAlign="center"
                    className={styles.optionsGrid}
                >
                    <Grid.Row>
                        <Grid.Column>
                            <Button color="orange" fluid>
                                <Icon name="edit" /> Edit Profile
                            </Button>
                        </Grid.Column>
                        <Grid.Column>
                            <Button color="green" fluid>
                                <Icon name="info circle" /> Current Plan
                            </Button>
                        </Grid.Column>
                    </Grid.Row>
                    <Grid.Row>
                        <Grid.Column>
                            <Button color="orange" fluid>
                                <Icon name="history" /> Subscription History
                            </Button>
                        </Grid.Column>
                        <Grid.Column>
                            <Button color="green" fluid>
                                <Icon name="heart" /> Favorites
                            </Button>
                        </Grid.Column>
                    </Grid.Row>
                    <Grid.Row>
                        <Grid.Column>
                            <Button color="orange" fluid>
                                <Icon name="star" /> Ratings & Feedback
                            </Button>
                        </Grid.Column>
                        <Grid.Column>
                            <Button color="green" fluid>
                                <Icon name="envelope" /> Send Feedback
                            </Button>
                        </Grid.Column>
                    </Grid.Row>
                    <Grid.Row>
                        <Grid.Column>
                            <Button color="blue" fluid>
                                <Icon name="help circle" /> Support
                            </Button>
                        </Grid.Column>
                    </Grid.Row>
                </Grid>
            </div>
            <Footer />
        </>
    );
}
export default Account;
