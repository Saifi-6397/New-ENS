import './App.css'
import Header from './components/Header'
import HeroSection from './pages/HeroSection'
import AiSolutions from './pages/AiSolutions'
import Brand from './pages/Brand'
// import EnsProud from './pages/EnsProud.jsx';
import ServiceSection from './pages/serviceSection.jsx';  
import MoreProjects from './pages/projects.jsx';
import AISection from './pages/BusinessSolution.jsx';
import Testimonials from './pages/Testimonials.jsx';
import TechMaster from './pages/TechMaster.jsx';
import CallToAction from './pages/CallToAction.jsx';
import Footer from './pages/Footer.jsx';

function App() {

  return (
    <>
      <Header />
      <HeroSection />
      <AiSolutions />
      <Brand />
      {/* <EnsProud /> */}
      <ServiceSection />
      <MoreProjects />
      <AISection />
      <Testimonials />
      <TechMaster />
      <CallToAction />
      <Footer />
    </>
  )
}

export default App
