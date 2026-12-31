import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Cpu,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import profilePhoto from '../assets/prajkta-profile.jpg';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  // Subtle 3D tilt parallax for the right-side portrait showcase
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 160,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 160,
    damping: 20,
  });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const nameLines = [
    { text: personalInfo.firstName, gradient: false },
    { text: `${personalInfo.middleName} ${personalInfo.lastName}`, gradient: true },
  ];

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left: Editorial Intro */}
          <div className="hero-content">
            <motion.div
              className="status-badge"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <span className="status-pulse" aria-hidden="true" />
              <span>{personalInfo.availability}</span>
            </motion.div>

            <motion.p
              className="hero-greeting"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              Hello, I&apos;m
            </motion.p>

            <h1 className="hero-title" aria-label={personalInfo.fullName}>
              {nameLines.map((line, i) => (
                <span className="reveal-line" key={line.text}>
                  <motion.span
                    className={`reveal-inner ${line.gradient ? 'gradient-text' : ''}`}
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.24 + i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              className="hero-role-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48 }}
            >
              <span>{personalInfo.educationShort}</span>
              <span className="hero-role-divider" aria-hidden="true">
                /
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={personalInfo.roles[roleIndex]}
                  className="hero-role-cycle"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  {personalInfo.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.58 }}
            >
              {personalInfo.heroSummary}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.68 }}
            >
              <a href="#projects" className="btn btn-primary">
                Explore Projects
                <ArrowRight size={17} />
              </a>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <FileDown size={17} />
                View Resume
              </a>
              <a href="#contact" className="btn btn-ghost hero-contact-link">
                Contact
              </a>
            </motion.div>

            <motion.div
              className="hero-socials"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.78 }}
            >
              <span className="hero-social-label">Connect</span>
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="social-icon-btn"
                aria-label="Send email"
                title="Email"
              >
                <Mail size={18} />
              </a>
            </motion.div>
          </div>

          {/* Right: Glowing Portrait Showcase */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className="hero-visual-halo" aria-hidden="true" />

            <motion.div
              className="portrait-stage"
              style={{ rotateX, rotateY }}
            >
              {/* Floating decorative skill badges */}
              <motion.div
                className="floating-chip chip-react"
                animate={{ y: [-6, 8, -6] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Sparkles size={14} />
                <span>React.js</span>
              </motion.div>

              <motion.div
                className="floating-chip chip-cpp"
                animate={{ y: [7, -7, 7] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Cpu size={14} />
                <span>C / C++</span>
              </motion.div>

              <motion.div
                className="floating-chip chip-js"
                animate={{ y: [-5, 6, -5] }}
                transition={{ duration: 4.9, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Code2 size={14} />
                <span>JavaScript</span>
              </motion.div>

              {/* Outer glowing gradient border card */}
              <div className="portrait-frame-outer">
                <div className="portrait-frame-inner">
                  <img
                    src={profilePhoto}
                    alt="Prajkta Rajesh Humane"
                    className="portrait-image"
                  />
                  <div className="portrait-vignette" aria-hidden="true" />
                </div>

                {/* Compact floating glass info bar */}
                <div className="portrait-caption-bar">
                  <div>
                    <div className="portrait-caption-name">Prajkta Humane</div>
                    <div className="portrait-caption-sub">B.Tech CSE · 3rd Year</div>
                  </div>
                  <span className="portrait-status-pill">
                    <span className="portrait-status-dot" />
                    SDE Intern
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#about" className="scroll-indicator" aria-label="Scroll to About section">
        <div className="scroll-mouse">
          <motion.span
            className="scroll-wheel"
            animate={{ y: [0, 11, 0], opacity: [1, 0.25, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <span>Scroll</span>
      </a>
    </section>
  );
}
