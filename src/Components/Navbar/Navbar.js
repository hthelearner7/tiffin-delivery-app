import { NavLink, Outlet } from 'react-router-dom';
import { Button } from 'semantic-ui-react'
import logo from '../../assets/images/trophos logo.png';
import styles from './Navbar.module.css';
import { useUser } from '../../Contexts/userContext';
import { signOut } from 'firebase/auth';
import { auth } from '../../Firebase/Firebaseinit';
function Navbar(){
    const {user, setUser} = useUser();

    const handleAuthClick =async ()=>{
        if(user){
            signOut(auth).then(()=>{
                setUser(null);
            })
        }
    }

    return (
        <>
        <nav className={styles.navbar} >
            <div className={styles.logoContainer} >
                <img className={styles.logo} src={logo} />
            </div>
            <div className={styles.navMenu} >
                <NavLink className={({isActive})=>isActive?`${styles.itemActive}`:""} to="/" >
                    <h4>Home</h4>
                </NavLink>
                <NavLink className={({isActive})=>isActive?`${styles.itemActive}`:""} to="/explore" >
                    <h4>Explore Tiffins</h4>
                </NavLink>
                <NavLink className={({isActive})=>isActive?`${styles.itemActive}`:""} to="/about" >
                    <h4>About us</h4>
                </NavLink>
                <NavLink className={({isActive})=>isActive?`${styles.itemActive}`:""} to="/account" >
                    <h4>Account</h4>
                </NavLink>
                <NavLink to={user?"/":"/signin"} >
                    <Button onClick={handleAuthClick} color={user?'orange':'green'}>{user?'Logout':'Sign In'}</Button>
                </NavLink>
            </div>
        </nav>
        <Outlet/>
        </>
    )
}
export default Navbar;