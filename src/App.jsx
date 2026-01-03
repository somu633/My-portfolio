import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import BackgroundStars from "./components/BackgroundStars";
import CustomCursor from "./components/CustomCursor";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import ProjectSection from "./components/ProjectSection";
import Contact from "./components/Contact";
import Preloader from "./components/Preloader";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative min-h-screen w-full bg-[#030014] overflow-x-hidden font-sans selection:bg-purple-500/30">

    
      <AnimatePresence mode="wait">
        {isLoading && <Preloader key="loader" />}
      </AnimatePresence>

      
      <CustomCursor />
      <BackgroundStars />

      
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar />

            
            <Hero />

            <About />

            <Skills />

            <Experience />

            <ProjectSection />

            <Contact />

            <footer className="py-20 text-center text-gray-600 border-t border-white/5 bg-[#030014] relative z-10">
              <p className="tracking-widest text-xs uppercase font-medium">
                © 2026 <span className="text-white">SUBHA</span>. All rights reserved.
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;