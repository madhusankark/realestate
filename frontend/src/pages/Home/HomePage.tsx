import Navbar from "../../components/commonComponents/Navbar";
import Hero from "../../components/Home/Hero";
import FeaturedProperties from "../../components/Home/FeaturedProperties";
import Footer from "../../components/commonComponents/Footer";
import Categories from "../../components/Home/Categories";

const HomePage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedProperties />
      <Footer />
    </>
  );
};

export default HomePage;