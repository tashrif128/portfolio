import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Expertise from "./components/Expertise.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Education from "./components/Education.jsx";
import Certifications from "./components/Certifications.jsx";
import Languages from "./components/Languages.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import CurveDivider from "./components/CurveDivider.jsx";

export default function App() {
  return (
    <div className="bg-base min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <CurveDivider />
        <Expertise />
        <Skills />
        <CurveDivider />
        <Experience />
        <Projects />
        <CurveDivider />
        <Education />
        <Certifications />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
