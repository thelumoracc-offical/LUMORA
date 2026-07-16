import HeroSection from '../components/home/HeroSection';
import AboutBrandSection from '../components/home/AboutBrandSection';
import FeaturedProducts from '../components/home/FeaturedProducts';
import WhyChooseLumora from '../components/home/WhyChooseLumora';

const Home = () => {
  return (
    <div className="bg-lumora-dark">
      <HeroSection />
      <div
        className="relative z-10 bg-gradient-to-b from-lumora-dark via-lumora-dark-surface to-lumora-dark"
        data-nav-bg-gradient="#14100D,#1C1612,#14100D"
      >
        <AboutBrandSection />
        <FeaturedProducts />
        <WhyChooseLumora />
      </div>
    </div>
  );
};

export default Home;
