import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import HeroSection from "../components/herosection";
import PopularDestinations from "../components/populardestination";

function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <PopularDestinations />
      <Footer />
    </>
  );
}

export default Home;