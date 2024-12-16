import { Button, Icon, /*Card,*/ Grid, Header, Divider } from "semantic-ui-react";
import styles from './Account.module.css';
import { useUser } from "../../Contexts/userContext";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../Firebase/Firebaseinit";
import Footer from "../../Components/Footer/Footer";
function Account(){
    const {user}=useUser();
    const [userData,setUserData]=useState(null);
    const [profileInitial, setProfileInitial] = useState(null);
    useEffect(()=>{
     const fetchUserData=async()=>{
        const userData= (await getDoc(doc(db,'users',user.uid))).data();
        console.log(userData);
        setUserData(userData);
        setProfileInitial(userData?.name?.charAt(0).toUpperCase());
     }
     fetchUserData();
    },[]);

    return (<>
    <div className={styles.accountsPageContainer}>
      {/* Profile Section */}
      <div className={styles.profileHeader}>
        <div className={styles.profilePicture}>
          <span>{profileInitial}</span>
        </div>
        <Header as="h2" style={{ color: "#FF5722" }}> {/* Orange for highlight */}
          {userData?.name}
        </Header>
        <p className={styles.userDetails}>{userData?.email}</p>
        <p className={styles.userDetails}>{userData?.phone}</p>
        <p className={styles.userDetails}>
          {userData?.address}, {userData?.pincode}
        </p>
      </div>

      <Divider />

      {/* Options Section */}
      <Grid stackable columns={2} textAlign="center" className={styles.optionsGrid}>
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
    <Footer/>
    </>)
}
export default Account;