import PageWrapper from "../components/PageWrapper";

import Hero from "../components/Hero";
import Features from "../components/Features";
import Products from "../components/Products";
import About from "../components/About";
import Gallery from "../components/Gallery";
import BakeryMessage from "../components/BakeryMessage";

function Home() {
  return (
    <PageWrapper>
      <Hero />
      <Features />
      <Products />
      <About />
      <BakeryMessage />
      <Gallery />
    </PageWrapper>
  );
}

export default Home;