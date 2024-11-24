import { Container, Grid, Icon, Header, Segment } from 'semantic-ui-react';
import styles from './WhyChooseUs.module.css';
function WhyChooseUs(){

    const features = [
        {
          icon: 'food',
          title: 'Healthy & Homemade',
          description: 'Freshly prepared meals using high-quality ingredients, just like home.',
        },
        {
          icon: 'truck',
          title: 'On-Time Delivery',
          description: 'Enjoy timely delivery to ensure your meals are always fresh and hot.',
        },
        {
          icon: 'rupee sign',
          title: 'Affordable Pricing',
          description: 'Delicious meals at prices that fit your budget.',
        },
        {
          icon: 'heart',
          title: 'Customer Satisfaction',
          description: 'Your satisfaction is our priority. We care about your feedback.',
        },
    ];

    return(
        <section>
            <Container style={{ padding: '4em 0' }}>
                <Header as="h2" textAlign="center" style={{ marginBottom: '2em', color: '#1e5287' }}>
                    Why Choose Us
                </Header>
                <Grid stackable columns={4} textAlign="center">
                    {features.map((feature, index) => (
                    <Grid.Column key={index}>
                        <Segment
                        style={{ minHeight: '250px', display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'center', position:'relative' }} >
                        <div className={styles.halfCircle} ></div>
                        <Icon style={{zIndex:'2'}} name={feature.icon} size="huge" color="green" />
                        <Header as="h3" style={{ marginTop: '1em', color: '#1e5287' }}>
                            {feature.title}
                        </Header>
                        <p>{feature.description}</p>
                        </Segment>
                    </Grid.Column>
                    ))}
                </Grid>
            </Container>
        </section>
    )
}

export default WhyChooseUs;