import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import FloatingButtons from "./components/layout/FloatingButtons";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Stats from "./components/sections/Stats";
import Products from "./components/sections/Products";
import WhyChoose from "./components/sections/WhyChoose";
import Investment from "./components/sections/Investment";
import Package from "./components/sections/Package";
import Kitchen from "./components/sections/Kitchen";
import Process from "./components/sections/Process";
import Requirements from "./components/sections/Requirements";
import Gallery from "./components/sections/Gallery";
import FAQ from "./components/sections/FAQ";
import Enquiry from "./components/sections/Enquiry";

/**
 * Keshar Amruttulya – Website V2.0
 * Single-page franchise website. Sections follow the 14-part structure:
 * 01 Hero · 02 About · 03 Stats · 04 Menu · 05 Why Keshar · 06 Investment · 07 Package
 * 08 Kitchen · 09 Process · 10 Requirements · 11 Gallery · 12 FAQ · 13 Enquiry · 14 Footer
 */
export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Stats />
        <Products />
        <WhyChoose />
        <Investment />
        <Package />
        <Kitchen />
        <Process />
        <Requirements />
        <Gallery />
        <FAQ />
        <Enquiry />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
