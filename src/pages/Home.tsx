import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import HowWeWork from '../components/home/HowWeWork';
import Highlights from '../components/home/Highlights';
import Certifications from '../components/home/Certifications';

const Home = () => {
  return (
    <main>
      <Hero />
      <Categories />
      <HowWeWork />
      <Highlights />
      <Certifications />
    </main>
  );
};

export default Home;
