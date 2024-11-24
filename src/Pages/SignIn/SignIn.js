import { useState } from 'react';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../../Firebase/Firebaseinit';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Form, Button, Grid, Header, Segment } from 'semantic-ui-react';
import { useUser } from '../../Contexts/userContext';
function SignIn(){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const {setUser} = useUser();

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Sign In:', { email, password });
        signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed in 
            const user = userCredential.user;
            setUser(user);
            navigate('/');
            // ...
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
        });
        // Add logic for authentication here
    };
    return (
        <Container style={{ maxWidth: '500px', marginTop: '5em'}}>
            <Segment raised style={{padding:'5rem'}} >
                <Header as="h2" textAlign="center" color="blue">
                Sign In to Trophos
                </Header>
                <Form onSubmit={handleSubmit}>
                <Form.Input
                    label="Email"
                    placeholder="Enter your email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{
                        maxWidth: '50vw',
                        marginLeft:'auto',
                        marginRight: 'auto'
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
                        maxWidth: '50vw',
                        marginLeft:'auto',
                        marginRight: 'auto'
                    }}
                />
                <Button type="submit" color="blue" >
                    Sign In
                </Button>
                </Form>
                <Grid centered style={{ marginTop: '1em' }}>
                <Grid.Row style={{alignItems:'center'}} >
                    <p style={{margin:'0'}} >Don't have an account?</p>
                    <Link to="/signup" >
                        <Button
                        color="blue"
                        basic
                        style={{ marginLeft: '0.5em' }}
                        >
                        Sign Up
                        </Button>
                    </Link>
                </Grid.Row>
                </Grid>
            </Segment>
        </Container>
    )
}
export default SignIn;