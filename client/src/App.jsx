import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Tools from './components/Tools';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Scene3D from './components/Scene3D';
import HoverEffects from './components/HoverEffects';

export default function App() {
  return (
    <>
      <Scene3D />
      <HoverEffects />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Tools />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
