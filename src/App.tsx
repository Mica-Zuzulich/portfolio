import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import StatsBar from "./components/StatsBar";
import TechMarquee from "./components/TechMarquee";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";

const App = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <StatsBar />
      <About />
      <TechMarquee />
      <Projects />
      <Experience />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
