import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-top-line" aria-hidden="true" />

      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-block">
            <a href="#home" className="nav-brand">
              <span className="brand-mark">{personalInfo.initials}</span>
              <span>{personalInfo.fullName}</span>
            </a>
            <p className="footer-tagline">
              {personalInfo.educationShort} &amp; {personalInfo.role} crafting modern web experiences with clean code and thoughtful design.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="footer-nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hero-socials" style={{ paddingTop: 0 }}>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="social-icon-btn"
              aria-label="Email"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {year} {personalInfo.fullName}. All rights reserved. Built with React &amp; Framer Motion.
          </p>

          <button type="button" className="back-to-top" onClick={scrollToTop}>
            Back to Top
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
