import Faq from "../../Components/Faq/Faq";
import Footer from "../../Components/Footer/Footer";
import Hero from "../../Components/Hero/Hero";
import HowItWorks from "../../Components/HowItWorks/HowItWorks";
import WhyChooseUs from "../../Components/WhyChooseUs/WhyChooseUs";

function HomeServiceProvider() {
    return (
        <main>
            <Hero />
            <HowItWorks />
            <WhyChooseUs />
            <Faq />
            <Footer />
        </main>
    );
}
export default HomeServiceProvider;
