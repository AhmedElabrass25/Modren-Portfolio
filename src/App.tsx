import { Navbar } from './components/Navbar';

import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

import { Experience } from "./components/Experience";
import { Certifications } from "./components/Certifications";
import { ScrollToTop } from "./components/ScrollToTop";

function App() {
  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen font-sans text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <Hero />
      <Skills />
      <Experience />
      <Certifications />
      <ProjectsSection />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
}


export default App;
