import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import USPBand from "./components/USPBand";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Story from "./components/Story";
import Process from "./components/Process";
import Pricing from "./components/Pricing";
import CTABanner from "./components/CTABanner";
import Testimonial from "./components/Testimonial";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackgroundFX from "./components/BackgroundFX";
import ClientLogos from "./components/ClientLogos";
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
        <USPBand />
        <ClientLogos />
        <Services />
        <Story />
        <Portfolio />
        <Testimonial />
        <Process />
        <CTABanner />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
