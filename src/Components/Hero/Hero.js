import { Button } from 'semantic-ui-react';
import heroImage from '../../assets/images/hero section.png';
import styles from './Hero.module.css';
import { forward } from '../../assets/svgs/utils';
function Hero(){
    return (
        <section className={styles.heroSection} >
            <img className={styles.heroImage} src={heroImage} />
            <div className={styles.heroLeftContent} >
                <p>Fresh, Healthy Tiffins Delivered!</p>
                <p>Tasty Tiffins, Just a Click Away!</p>
                <p>📦 Daily Meals Delivered to Your Doorstep</p>
                <p>🍲 Homemade Flavors Packed with Love</p>
                <p>💪 Healthy, Balanced, and Delicious</p>
                <Button circular color="orange" >
                    <span>Order Now</span> {forward}
                </Button>
            </div>
        </section>
    )
}
export default Hero;