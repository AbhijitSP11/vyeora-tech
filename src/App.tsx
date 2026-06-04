import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackgroundFX from "./components/BackgroundFX";
import ClientLogos from "./components/ClientLogos";
import MarqueeDivider from "./components/MarqueeDivider";
import Loader from "./components/Loader";
import Cursor from "./components/Cursor";
import SmoothScroll from "./components/SmoothScroll";
import ScrollProgress from "./components/ScrollProgress";
import NoiseOverlay from "./components/NoiseOverlay";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Loader />
      <SmoothScroll />
      <Cursor />
      <ScrollProgress />
      <NoiseOverlay />
      <BackgroundFX />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <ClientLogos />
        <Services />
        <MarqueeDivider items={["Design", "Engineer", "Ship", "Scale"]} />
        <Portfolio />
        <MarqueeDivider
          items={["Crafted with care", "Built to last", "Made in India"]}
          reverse
        />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
