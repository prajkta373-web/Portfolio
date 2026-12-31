import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import AnimatedBackground from './components/AnimatedBackground';
import PageLoader from './components/PageLoader';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PortfolioChatbot from './components/chatbot/PortfolioChatbot';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <AnimatePresence>{loading && <PageLoader key="loader" />}</AnimatePresence>

        <AnimatedBackground />
        <ScrollProgress />
        <Navbar />

        <main>
          <Hero />
          <div className="section-divider" aria-hidden="true" />
          <About />
          <div className="section-divider" aria-hidden="true" />
          <Skills />
          <div className="section-divider" aria-hidden="true" />
          <Projects />
          <div className="section-divider" aria-hidden="true" />
          <Contact />
        </main>

        <Footer />
        <PortfolioChatbot />
      </div>
    </MotionConfig>
  );
}
