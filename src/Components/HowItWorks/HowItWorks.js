import { Container, Grid, Icon, Header } from 'semantic-ui-react';
function HowItWorks(){

    const steps = [
        {
          icon: 'clipboard list',
          title: 'Choose Your Meal Plan',
          description: 'Select from monthly, quarterly, or half-yearly plans that suit your needs.',
        },
        {
          icon: 'cart',
          title: 'Place Your Order',
          description: 'Customize your meal and complete your order online.',
        },
        {
          icon: 'shipping fast',
          title: 'Get Fresh Delivery',
          description: 'Enjoy fresh, homemade meals delivered to your doorstep daily.',
        },
    ];

    return(
        <section>
            <Container style={{ padding: '4em 0' }}>
                <Header as="h1" textAlign="center" style={{ marginBottom: '2em', color: '#1e5287' }}>
                    How It Works
                </Header>
                <Grid stackable columns={3} textAlign="center">
                    {steps.map((step, index) => (
                    <Grid.Column key={index}>
                        <Icon name={step.icon} size="huge" color="green" />
                        <Header as="h3" style={{ marginTop: '1em',  color: '#1e5287' }}>
                        {step.title}
                        </Header>
                        <p style={{fontWeight:'600',  color: '#1e5287'}} >{step.description}</p>
                    </Grid.Column>
                    ))}
                </Grid>
            </Container>
        </section>
    )
}
export default HowItWorks;