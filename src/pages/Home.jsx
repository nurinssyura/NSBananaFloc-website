import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Process from "../components/Process/Process";
import Features from "../components/Features/Features";
import Specifications from "../components/Specifications/Specifications";
import DosageCalculator from "../components/DosageCalculator/DosageCalculator";
import Footer from "../components/Footer/Footer";
import WaterQuality from "../components/WaterQuality/WaterQuality";
import SmartGuide from "../components/SmartGuide/SmartGuide";
import HowToBuy from "../components/HowToBuy/HowToBuy";
import Contact from "../components/Contact/Contact";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Process />
      <Features />
      <Specifications />
      
      <DosageCalculator />
      <WaterQuality />
     <SmartGuide />
     
      <HowToBuy />
      <Contact />
      <Footer />
   
      
    
      
    </>
  );
}
