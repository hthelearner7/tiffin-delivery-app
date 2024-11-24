import { Container, Grid, Header, List, Segment } from 'semantic-ui-react';

function Footer(){
    return(
        <section>
            <Segment inverted vertical style={{ padding: '4em 0', backgroundColor: '#1e5287' }}>
                <Container>
                    <Grid divided stackable>
                    <Grid.Row>
                        <Grid.Column width={4}>
                        <Header as="h2" inverted>
                            About Us
                        </Header>
                        <p>
                            Trophos delivers home-style meals with a focus on quality and taste. Experience healthy, delicious tiffins delivered to your doorstep!
                        </p>
                        </Grid.Column>
                        <Grid.Column width={4}>
                        <Header as="h2" inverted>
                            Quick Links
                        </Header>
                        <List link inverted>
                            <List.Item as="a" href="#plans">Subscription Plans</List.Item>
                            <List.Item as="a" href="#how-it-works">How It Works</List.Item>
                            <List.Item as="a" href="#faq">FAQs</List.Item>
                            <List.Item as="a" href="#contact">Contact Us</List.Item>
                        </List>
                        </Grid.Column>
                        <Grid.Column width={4}>
                        <Header as="h2" inverted>
                            Contact
                        </Header>
                        <List inverted>
                            <List.Item>Phone: +91 9876543210</List.Item>
                            <List.Item>Email: support@trophos.com</List.Item>
                            <List.Item>Location: Delhi, India</List.Item>
                        </List>
                        </Grid.Column>
                        <Grid.Column width={4}>
                        <Header as="h2" inverted>
                            Follow Us
                        </Header>
                        <List horizontal link inverted>
                            <List.Item as="a" href="https://facebook.com">
                            <i className="facebook f icon"></i> Facebook
                            </List.Item>
                            <List.Item as="a" href="https://twitter.com">
                            <i className="twitter icon"></i> Twitter
                            </List.Item>
                            <List.Item as="a" href="https://instagram.com">
                            <i className="instagram icon"></i> Instagram
                            </List.Item>
                        </List>
                        </Grid.Column>
                    </Grid.Row>
                    </Grid>
                    <div style={{ textAlign: 'center', marginTop: '2em', color: '#ccc' }}>
                    © {new Date().getFullYear()} Trophos. All rights reserved.
                    </div>
                </Container>
            </Segment>
        </section>
    )
}

export default Footer;