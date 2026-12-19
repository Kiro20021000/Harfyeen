import ConfigNotice from "./components/ConfigNotice";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Navbar from "./components/Navbar";
import ServiceGrid from "./components/ServiceGrid";

export default function App() {
  return (
    <>
      <ConfigNotice />
      <Navbar />
      <main>
        <Hero />
        <ServiceGrid />
        <HowItWorks />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
