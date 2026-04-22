import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import Parent from "./propsPassing/Parent";
import IfElseComp from "./ConceptComp/IfElsecomponent"
import UseStateOne from "./hooks/UseStateOne";
import Bollywood from "./components/Bollywood";

function App() {
  return (
    <>
      <Navbar />
      <HeroSection/>
      <Features/>
      <Testimonials/>
       <Footer/> 
       <Parent/>
       <UseStateOne/>
      <Bollywood />
    </>
  );
}

export default App;